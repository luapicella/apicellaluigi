#!/bin/bash
set -e

echo "Building..."
npm run build

echo "Deploying to Cloudflare Pages..."
npx wrangler pages deploy dist/ --project-name apicellaluigi-dev --branch main

echo "Done! https://apicellaluigi.dev"
