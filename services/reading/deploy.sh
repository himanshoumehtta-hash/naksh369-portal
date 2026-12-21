#!/usr/bin/env bash
# One-time setup and deploy of the NAKSH369 reading service, run by you in Google Cloud Shell
# (console.cloud.google.com > the >_ icon), from the root of the naksh369-portal repository.
# It deploys in TEST_MODE=true: nothing is sent to clients and nothing is charged until you switch it off.
set -euo pipefail
PROJECT="${1:?Usage: bash services/reading/deploy.sh YOUR_PROJECT_ID}"
REGION=us-central1
BUCKET="${PROJECT}-naksh369-readings"
SA="naksh369-reading@${PROJECT}.iam.gserviceaccount.com"
gcloud config set project "$PROJECT"
gcloud services enable run.googleapis.com aiplatform.googleapis.com storage.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com cloudscheduler.googleapis.com
gcloud storage buckets describe "gs://$BUCKET" >/dev/null 2>&1 || gcloud storage buckets create "gs://$BUCKET" --location="$REGION" --uniform-bucket-level-access --public-access-prevention
gcloud iam service-accounts describe "$SA" >/dev/null 2>&1 || gcloud iam service-accounts create naksh369-reading --display-name="NAKSH369 reading service"
gcloud projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$SA" --role=roles/aiplatform.user --condition=None >/dev/null
gcloud storage buckets add-iam-policy-binding "gs://$BUCKET" --member="serviceAccount:$SA" --role=roles/storage.objectAdmin >/dev/null
gcloud artifacts repositories describe naksh369 --location="$REGION" >/dev/null 2>&1 || gcloud artifacts repositories create naksh369 --repository-format=docker --location="$REGION"
# Secrets: you are asked to paste each one. Leave a value as "unset" until you have it.
for S in WA_ACCESS_TOKEN WA_APP_SECRET WA_VERIFY_TOKEN STRIPE_SECRET_KEY STRIPE_WEBHOOK_SECRET TELEGRAM_BOT_TOKEN TELEGRAM_WEBHOOK_SECRET CRON_TOKEN; do
  if ! gcloud secrets describe "$S" >/dev/null 2>&1; then
    read -r -s -p "Value for $S (or unset): " V; echo
    printf '%s' "${V:-unset}" | gcloud secrets create "$S" --data-file=- >/dev/null
  fi
  gcloud secrets add-iam-policy-binding "$S" --member="serviceAccount:$SA" --role=roles/secretmanager.secretAccessor >/dev/null
done
gcloud builds submit --config services/reading/cloudbuild.yaml .
read -r -p "WhatsApp phone number ID (or unset): " WAID
read -r -p "Your Telegram chat ID for alerts (or unset): " TGCHAT
gcloud run deploy naksh369-reading --image "$REGION-docker.pkg.dev/$PROJECT/naksh369/reading:latest" --region "$REGION" \
  --service-account "$SA" --allow-unauthenticated --no-cpu-throttling --min-instances 0 --max-instances 2 --memory 1Gi --timeout 300 \
  --set-env-vars "GCP_PROJECT=$PROJECT,BUCKET=$BUCKET,TEST_MODE=true,PAY_PROVIDER=stripe,WA_PHONE_NUMBER_ID=$WAID,TELEGRAM_CHAT_ID=$TGCHAT" \
  --set-secrets "WA_ACCESS_TOKEN=WA_ACCESS_TOKEN:latest,WA_APP_SECRET=WA_APP_SECRET:latest,WA_VERIFY_TOKEN=WA_VERIFY_TOKEN:latest,STRIPE_SECRET_KEY=STRIPE_SECRET_KEY:latest,STRIPE_WEBHOOK_SECRET=STRIPE_WEBHOOK_SECRET:latest,TELEGRAM_BOT_TOKEN=TELEGRAM_BOT_TOKEN:latest,TELEGRAM_WEBHOOK_SECRET=TELEGRAM_WEBHOOK_SECRET:latest,CRON_TOKEN=CRON_TOKEN:latest"
URL=$(gcloud run services describe naksh369-reading --region "$REGION" --format='value(status.url)')
gcloud run services update naksh369-reading --region "$REGION" --update-env-vars "PUBLIC_URL=$URL"
CRON=$(gcloud secrets versions access latest --secret=CRON_TOKEN)
gcloud scheduler jobs describe naksh369-sweep --location="$REGION" >/dev/null 2>&1 || gcloud scheduler jobs create http naksh369-sweep --location="$REGION" --schedule="0 3 * * *" --uri="$URL/cron/sweep" --http-method=POST --headers="X-Cron-Token=$CRON"
echo "Deployed in test mode: $URL"
echo "WhatsApp webhook: $URL/wa/webhook   Stripe webhook: $URL/stripe/webhook (event checkout.session.completed)   Telegram webhook: $URL/tg/webhook"
