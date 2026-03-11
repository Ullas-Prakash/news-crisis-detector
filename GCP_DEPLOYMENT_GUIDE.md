# 🚀 GCP Deployment Guide - Crisis Intelligence Platform

This guide walks you through deploying the Crisis Intelligence Platform to Google Cloud Platform (GCP) using Cloud Run.

---

## 📋 Prerequisites

- ✅ GCP Account with billing enabled
- ✅ Google Cloud SDK installed locally ([Install SDK](https://cloud.google.com/sdk/docs/install))
- ✅ Docker installed ([Install Docker](https://docs.docker.com/get-docker/))
- ✅ MongoDB Atlas account ([Create free tier](https://www.mongodb.com/cloud/atlas))
- ✅ Git installed

---

## 🔧 Step 1: Setup GCP Project

### 1.1 Create a GCP Project

```bash
gcloud projects create crisis-intelligence-platform --name="Crisis Intelligence Platform"
```

### 1.2 Set your project ID

```bash
export PROJECT_ID=crisis-intelligence-platform
gcloud config set project $PROJECT_ID
```

### 1.3 Enable required APIs

```bash
gcloud services enable \
  run.googleapis.com \
  compute.googleapis.com \
  containerregistry.googleapis.com \
  cloudbuild.googleapis.com \
  secretmanager.googleapis.com
```

### 1.4 Authenticate Docker with GCP

```bash
gcloud auth configure-docker
```

---

## 🗄️ Step 2: Setup MongoDB Atlas

### 2.1 Create a MongoDB Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new project
3. Create a new M0 (free tier) cluster
4. Configure network access (allow all IPs: `0.0.0.0/0`)
5. Create a database user with username and password

### 2.2 Get connection string

```
mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
```

---

## 🔐 Step 3: Setup Secrets in GCP

### 3.1 Create secret for MongoDB URI

```bash
echo -n "mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority" | \
  gcloud secrets create mongodb-uri --data-file=-
```

### 3.2 Grant Cloud Run service access to secrets

```bash
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member=serviceAccount:PROJECT_NUMBER-compute@developer.gserviceaccount.com \
  --role=roles/secretmanager.secretAccessor
```

---

## 🐳 Step 4: Build and Push Docker Images

### 4.1 Build and push server image

```bash
cd server
docker build -t gcr.io/$PROJECT_ID/crisis-server:latest .
docker push gcr.io/$PROJECT_ID/crisis-server:latest
cd ..
```

### 4.2 Build and push client image

```bash
cd client
docker build -t gcr.io/$PROJECT_ID/crisis-client:latest .
docker push gcr.io/$PROJECT_ID/crisis-client:latest
cd ..
```

---

## 🚀 Step 5: Deploy to Cloud Run

### 5.1 Deploy Backend Server

```bash
gcloud run deploy crisis-server \
  --image gcr.io/$PROJECT_ID/crisis-server:latest \
  --platform managed \
  --region us-central1 \
  --port 5000 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --min-instances 1 \
  --set-env-vars NODE_ENV=production \
  --set-cloudsql-instances NONE \
  --allow-unauthenticated
```

### 5.2 Get server URL

```bash
SERVER_URL=$(gcloud run services describe crisis-server \
  --platform managed \
  --region us-central1 \
  --format 'value(status.url)')
echo "Server URL: $SERVER_URL"
```

### 5.3 Deploy Frontend Client

Create a `.env.production` file in the frontend:

```env
VITE_API_URL=<YOUR_SERVER_URL_FROM_STEP_5.2>
```

Then build and deploy:

```bash
cd client
npm run build
cd ..

gcloud run deploy crisis-client \
  --image gcr.io/$PROJECT_ID/crisis-client:latest \
  --platform managed \
  --region us-central1 \
  --port 3000 \
  --memory 256Mi \
  --cpu 1 \
  --max-instances 5 \
  --min-instances 1 \
  --allow-unauthenticated
```

### 5.4 Get client URL

```bash
CLIENT_URL=$(gcloud run services describe crisis-client \
  --platform managed \
  --region us-central1 \
  --format 'value(status.url)')
echo "Client URL: $CLIENT_URL"
```

---

## 🔄 Step 6: Update Backend with Secrets

```bash
gcloud run deploy crisis-server \
  --image gcr.io/$PROJECT_ID/crisis-server:latest \
  --platform managed \
  --region us-central1 \
  --set-env-vars "MONGODB_URI=projects/$PROJECT_ID/secrets/mongodb-uri/versions/latest" \
  --update-secrets "MONGODB_URI=mongodb-uri:latest"
```

---

## 📊 Step 7: Verify Deployment

### 7.1 Check backend health

```bash
curl $SERVER_URL/
```

Expected response:

```json
{
  "message": "🌍 Crisis Intelligence Platform API is running!",
  "version": "2.0.0",
  "features": [
    "MongoDB Integration",
    "Live News Ingestion",
    "Risk Scoring",
    "Analytics",
    "Advanced Search"
  ]
}
```

### 7.2 Check frontend access

Open `$CLIENT_URL` in browser - you should see the Crisis Intelligence Platform

### 7.3 View logs

```bash
# Backend logs
gcloud run logs read crisis-server --limit 50

# Frontend logs
gcloud run logs read crisis-client --limit 50
```

---

## 🔄 Step 8: Setup Continuous Deployment (Optional)

### 8.1 Create Cloud Build pipeline

```bash
gcloud builds submit --config cloudbuild.yaml
```

### 8.2 Connect GitHub repository (Optional)

1. Go to Cloud Build in GCP Console
2. Click "Connect Repository"
3. Select GitHub and authenticate
4. Select your repository
5. Create a build trigger:
   - Branch: `main`
   - Build config: `cloudbuild.yaml`

---

## 📈 Monitoring & Scaling

### View metrics in Cloud Console

```bash
gcloud run describe crisis-server --platform managed --region us-central1
```

### Adjust auto-scaling

```bash
gcloud run deploy crisis-server \
  --image gcr.io/$PROJECT_ID/crisis-server:latest \
  --min-instances 2 \
  --max-instances 20 \
  --region us-central1 \
  --update-env-vars NODE_ENV=production
```

---

## 💾 Backup & Restore

### Backup MongoDB data

```bash
mongodump --uri "mongodb+srv://username:password@cluster.mongodb.net/db_name" --out ./backup
```

### Restore MongoDB data

```bash
mongorestore --uri "mongodb+srv://username:password@cluster.mongodb.net/db_name" ./backup
```

---

## 🛑 Cleanup (Stop spending money)

### Delete Cloud Run services

```bash
gcloud run services delete crisis-server --region us-central1
gcloud run services delete crisis-client --region us-central1
```

### Delete Docker images

```bash
gcloud container images delete gcr.io/$PROJECT_ID/crisis-server:latest
gcloud container images delete gcr.io/$PROJECT_ID/crisis-client:latest
```

### Delete MongoDB cluster (if using temporary free tier)

1. Go to MongoDB Atlas
2. Delete the cluster

---

## 🆘 Troubleshooting

### Images not found in Cloud Build

**Error:** `image not found`

**Solution:**

```bash
gcloud auth configure-docker
docker build -t gcr.io/$PROJECT_ID/crisis-server:latest ./server
docker push gcr.io/$PROJECT_ID/crisis-server:latest
```

### MongoDB connection timeout

**Error:** `connection refused` or `timeout`

**Solution:**

1. Check MongoDB Atlas network access (whitelist `0.0.0.0/0`)
2. Verify MongoDB URI in Cloud Run environment variable
3. Check VPC connectivity in GCP

### Health check failing

**Error:** `Service: The user-provided container failed to start and listen on the port defined provided by the PORT environment variable`

**Solution:**

1. Check that server listens on `process.env.PORT` (default 5000)
2. Verify `EXPOSE 5000` in Dockerfile
3. Check logs: `gcloud run logs read crisis-server`

### Environment variables not loading

**Solution:**

```bash
gcloud run deploy crisis-server \
  --update-env-vars KEY1=value1,KEY2=value2 \
  --region us-central1
```

---

## 📚 Useful Commands

```bash
# List all Cloud Run services
gcloud run services list

# View service traffic logs
gcloud run logs read crisis-server --tail

# Update environment variables
gcloud run deploy crisis-server --set-env-vars KEY=value --region us-central1

# Get service URL
gcloud run services describe crisis-server --format 'value(status.url)'

# Disable a service
gcloud run services delete crisis-server --region us-central1

# Check quotas
gcloud compute project-info describe --project=$PROJECT_ID
```

---

## 📖 Additional Resources

- [Google Cloud Run Documentation](https://cloud.google.com/run/docs)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [MongoDB Atlas Network Access](https://docs.atlas.mongodb.com/security-whitelist/)
- [Cloud Run Pricing](https://cloud.google.com/run/pricing)

---

**Last Updated:** March 8, 2026  
**Author:** Crisis Intelligence Platform Team
