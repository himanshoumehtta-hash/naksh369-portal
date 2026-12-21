# Build from the repository root:  gcloud builds submit --config services/reading/cloudbuild.yaml .
FROM node:22-slim
WORKDIR /app
COPY services/reading/package.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY services/reading/src ./src
COPY public/places ./places
ENV PLACES_DIR=/app/places NODE_ENV=production
CMD ["node", "src/server.mjs"]
