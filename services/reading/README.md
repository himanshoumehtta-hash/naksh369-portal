# NAKSH369 no-touch reading service

Ask, Spark and Blueprint readings (astrology, numerology, tarot and palmistry) with nobody in the loop:

1. The client sends the order that naksh369.com pre-fills on WhatsApp.
2. The service checks the details and consent, works out the price in the client's currency from their phone's country code, and replies with a Stripe payment link. It says plainly that the reading is written by AI, with no person and no call.
3. Stripe confirms the payment. The service computes the chart with the website's own engine (Lahiri, whole-sign houses, Vimshottari, numerology). For tarot it draws cards at random, and for palmistry it reads the two photos the client sends. Then Gemini on Vertex AI writes the reading.
4. An automatic safety check looks for predictions of death, shares or betting tips, medical claims, guarantees, fear or sorcery claims and a missing AI line. A failing reading is rewritten once. If it fails again, it is held and you get one Telegram alert. This is the only case where you are needed.
5. Delivery comes on WhatsApp. Ask is a message. Spark and Blueprint are a branded PDF, or messages for Hindi, Arabic and other non-Latin scripts until the PDF carries those fonts.
6. The client can reply CANCEL, REFUND or DELETE MY DATA at any time. Delivered orders are deleted after 30 days.

It runs on Cloud Run in your own Google Cloud project and is paid from your credit: Cloud Run, Vertex AI Gemini, Cloud Storage, Secret Manager and Cloud Scheduler. No GPU is needed.

## Status
- Flow tested here in test mode, with Gemini, WhatsApp and Stripe faked (test/local-test.mjs): order, payment link, paid, reading, check, delivery, duplicate webhooks, signatures, currencies and data deletion.
- Not yet run with the real chart and PDF libraries, or against real Google, Meta or Stripe services.
- Ships with TEST_MODE=true, which sends nothing and charges nothing.

## Your steps, in order
1. **Google Cloud:** open Cloud Shell, clone the repository and run `bash services/reading/deploy.sh YOUR_PROJECT_ID`. Paste "unset" for any secret you don't have yet.
2. **WhatsApp:** at developers.facebook.com, create a Business app with the WhatsApp product and use its free test number first. Set the webhook to `SERVICE_URL/wa/webhook`, use the same verify token you gave the script, and subscribe to `messages`. Put the access token, app secret and phone number ID in Secret Manager and the service. Moving +91 83559 04017 onto the API takes it out of the normal WhatsApp Business app, so a second number is easier.
3. **Stripe:** open a Stripe account for Mehtta Nova FZCO. Stripe accepts UAE free zone companies with a valid trade licence. Add the webhook `SERVICE_URL/stripe/webhook` for `checkout.session.completed`, and put the secret key and webhook secret in Secret Manager. Stripe checks your business activity, and your IFZA licence doesn't yet list astrology. Without Stripe, set PAY_PROVIDER=manual: clients pay by your UAE QR, reply PAID with the reference, and you tap Confirm in Telegram.
4. **Telegram (optional):** create a bot with @BotFather, set its webhook to `SERVICE_URL/tg/webhook` with the secret token, and add the bot token and your chat ID.
5. **Website:** the Ask and free-chart forms pre-fill WhatsApp to +91 83559 04017. Point them at the API number once it is live.
6. **Go live:** test with your own phone in test mode, then set TEST_MODE=false.

## Running the tests
`npm install` then `PLACES_DIR=../../public/places node test/local-test.mjs`.
