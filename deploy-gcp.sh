#!/bin/bash

# Crisis Intelligence Platform - GCP Deployment Script
# This script automates the deployment process to Google Cloud Run

set -e  # Exit on error

echo "================================================"
echo "🚀 Crisis Intelligence Platform - GCP Deployment"
echo "================================================"

# Configuration
PROJECT_ID=${1:-crisis-intelligence-platform}
REGION=${2:-us-central1}
SERVER_NAME="crisis-server"
CLIENT_NAME="crisis-client"

echo ""
echo "📋 Configuration:"
echo "  Project ID: $PROJECT_ID"
echo "  Region: $REGION"
echo "  Server Name: $SERVER_NAME"
echo "  Client Name: $CLIENT_NAME"
echo ""

# Step 1: Set GCP project
echo "1️⃣  Setting GCP project..."
gcloud config set project $PROJECT_ID

# Step 2: Enable APIs
echo "2️⃣  Enabling required GCP APIs..."
gcloud services enable \
  run.googleapis.com \
  compute.googleapis.com \
  containerregistry.googleapis.com \
  cloudbuild.googleapis.com \
  secretmanager.googleapis.com

# Step 3: Configure Docker
echo "3️⃣  Configuring Docker authentication..."
gcloud auth configure-docker

# Step 4: Build server image
echo "4️⃣  Building server Docker image..."
docker build -t gcr.io/$PROJECT_ID/$SERVER_NAME:latest ./server
docker push gcr.io/$PROJECT_ID/$SERVER_NAME:latest

# Step 5: Build client image
echo "5️⃣  Building client Docker image..."
docker build -t gcr.io/$PROJECT_ID/$CLIENT_NAME:latest ./client
docker push gcr.io/$PROJECT_ID/$CLIENT_NAME:latest

# Step 6: Deploy server
echo "6️⃣  Deploying backend server to Cloud Run..."
gcloud run deploy $SERVER_NAME \
  --image gcr.io/$PROJECT_ID/$SERVER_NAME:latest \
  --platform managed \
  --region $REGION \
  --port 5000 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --min-instances 1 \
  --set-env-vars NODE_ENV=production \
  --allow-unauthenticated

# Get server URL
SERVER_URL=$(gcloud run services describe $SERVER_NAME \
  --platform managed \
  --region $REGION \
  --format 'value(status.url)')

echo "✅ Server deployed: $SERVER_URL"

# Step 7: Deploy client
echo "7️⃣  Deploying frontend client to Cloud Run..."

# Create production env file
cat > client/.env.production << EOF
VITE_API_URL=$SERVER_URL
EOF

gcloud run deploy $CLIENT_NAME \
  --image gcr.io/$PROJECT_ID/$CLIENT_NAME:latest \
  --platform managed \
  --region $REGION \
  --port 3000 \
  --memory 256Mi \
  --cpu 1 \
  --max-instances 5 \
  --min-instances 1 \
  --allow-unauthenticated

# Get client URL
CLIENT_URL=$(gcloud run services describe $CLIENT_NAME \
  --platform managed \
  --region $REGION \
  --format 'value(status.url)')

echo "✅ Client deployed: $CLIENT_URL"

echo ""
echo "================================================"
echo "🎉 Deployment Complete!"
echo "================================================"
echo ""
echo "📊 Application URLs:"
echo "  Frontend: $CLIENT_URL"
echo "  Backend API: $SERVER_URL"
echo "  Health Check: $SERVER_URL/"
echo ""
echo "⚠️  Important: Update MongoDB URI as Secret"
echo "  gcloud secrets create mongodb-uri --data-file=- <<< 'YOUR_MONGODB_URI'"
echo "  gcloud run deploy $SERVER_NAME --update-secrets 'MONGODB_URI=mongodb-uri:latest'"
echo ""
echo "📖 For more details, see GCP_DEPLOYMENT_GUIDE.md"
echo ""
