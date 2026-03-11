# 🌐 Crisis Intelligence Platform v2.0

A comprehensive real-time crisis monitoring and risk assessment system powered by live news feeds, advanced risk scoring algorithms, and interactive analytics dashboards.

**Previous Version:** Static dashboard with mock data  
**Current Version:** Fully dynamic, database-driven crisis intelligence platform

---

## 🎯 Features

### ✨ Core Capabilities

- **Real-Time News Ingestion**: Automated fetching from NewsAPI every hour
- **MongoDB Integration**: Scalable event storage and historical analysis
- **Advanced Risk Scoring**: Proprietary algorithm (0-100 risk scale)
- **Interactive Dashboard**: Dynamic home page with auto-refresh (15 min)
- **Advanced Search**: Filter by severity, event type, country, keywords
- **Analytics Dashboard**: Charts and visualizations using Recharts
- **Responsive Design**: Mobile-friendly interface with dark theme
- **Background Jobs**: Automated news fetching with node-cron

### 🚀 Upgraded Features (v2.0)

- ✅ Fully database-driven (MongoDB + Mongoose)
- ✅ Real news ingestion (NewsAPI integration)
- ✅ React Router with multi-page navigation
- ✅ Advanced filtering and search
- ✅ Analytics with charts and statistics
- ✅ Loading states and error handling
- ✅ Environment variable configuration
- ✅ Clean project structure with controllers, models, routes
- ✅ Production-ready error handling

---

## 📁 Project Structure

```
News-Crisis-2/
├── server/                          ← Node.js / Express backend
│   ├── models/
│   │   └── Event.js                ← MongoDB Event schema
│   ├── controllers/
│   │   └── eventController.js       ← CRUD logic & analytics
│   ├── routes/
│   │   └── events.js                ← API endpoints
│   ├── services/
│   │   ├── riskScoring.js           ← Risk calculation algorithm
│   │   └── newsService.js           ← NewsAPI integration
│   ├── jobs/
│   │   └── newsIngestionJob.js      ← Background news fetching
│   ├── data/
│   │   └── mockEvents.json          ← Initial seed data (deprecated)
│   ├── .env                         ← Environment variables
│   ├── package.json
│   └── server.js                    ← Express app entry point
│
├── client/                          ← React (Vite) frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx             ← Dynamic events dashboard
│   │   │   ├── Search.jsx           ← Advanced search & filtering
│   │   │   ├── Analytics.jsx        ← Charts and statistics
│   │   │   └── About.jsx            ← Project information
│   │   ├── components/
│   │   │   ├── Navbar.jsx           ← Navigation component
│   │   │   ├── EventCard.jsx        ← Event display card
│   │   │   └── AlertBanner.jsx      ← High-risk alerts
│   │   ├── services/
│   │   │   └── api.js               ← API client functions
│   │   ├── hooks/
│   │   │   └── useEvents.js         ← Custom React hooks
│   │   ├── styles/
│   │   │   ├── Navbar.css
│   │   │   ├── Home.css
│   │   │   ├── Search.css
│   │   │   ├── Analytics.css
│   │   │   └── About.css
│   │   ├── App.jsx                  ← Root app with routing
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env                         ← Frontend env variables
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

---

## 🔧 Prerequisites

- **Node.js**: v18 or newer ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js
- **MongoDB Cloud Account**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)
- **NewsAPI Key**: [Get it here](https://newsapi.org/) (free tier available)

---

## ⚙️ Environment Configuration

### Server Setup (.env)

You've already configured this, but here's what's in `server/.env`:

```env
# MongoDB Connection (ALREADY CONFIGURED)
MONGODB_URI=mongodb+srv://Ullas-news-cluster:ullas-news123@news-crisis-cluster.ezq74tw.mongodb.net/?appName=news-crisis-cluster

# GDELT API Configuration (No API key required - open source)
# GDELT API: https://api.gdeltproject.org/api/v2/events/search

# Server Configuration
PORT=5000
NODE_ENV=development

# News Fetching Configuration
NEWS_FETCH_INTERVAL=3600000
CRISIS_KEYWORDS=crisis,disaster,earthquake,flood,strike,protest,emergency,alert,urgent
```

### Client Setup (.env)

Located in `client/.env`:

```env
# API Configuration
VITE_API_URL=http://localhost:5000
```

---

## 🚀 How to Run

### Step 1: Install Dependencies (ALREADY DONE)

```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

### Step 2: Start the Backend

```bash
cd server
npm run dev
```

**Expected Output:**

```
🔗 Connecting to MongoDB...
✅ MongoDB connected successfully!
📥 Seeding database with initial events...
✅ Seeded 8 initial events
🔄 Running initial news fetch...
⏰ Starting news ingestion scheduler...
📅 News will be fetched every hour (0 * * * *)

============================================================
✅ Crisis Intelligence Platform is ONLINE
============================================================
🚀 Server: http://localhost:5000
📡 API: http://localhost:5000/api/events
📊 Analytics: http://localhost:5000/api/events/analytics
🔍 Search: http://localhost:5000/api/events/search
============================================================
```

### Step 3: Start the Frontend

```bash
cd client
npm run dev
```

**Expected Output:**

```
  VITE v7.3.1  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 4: Open in Browser

Visit: **http://localhost:5173**

---

## 📊 API Endpoints

### Events

- `GET /api/events` - Get all events with optional filters

  ```bash
  # Examples:
  GET /api/events?severity=High&eventType=flood&country=Japan
  GET /api/events?sortBy=riskScore&order=-1&limit=50
  ```

- `GET /api/events/search` - Search events

  ```bash
  GET /api/events/search?keyword=earthquake&severity=High
  ```

- `GET /api/events/analytics` - Get analytics data

  ```bash
  GET /api/events/analytics
  ```

- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

---

## 🎨 Pages & Features

### 🏠 Home Page

- **Dynamic Events Display**: Real-time data from MongoDB
- **Summary Statistics**: High/Medium/Low severity counts
- **Sorting Options**: By risk score, severity, or date
- **Auto-Refresh**: Automatically updates every 15 minutes
- **Alert Banner**: Prominent warnings for high-risk events
- **Loading States**: Visual feedback during data fetch

### 🔍 Search Page

- **Keyword Search**: Search by title or description
- **Severity Filter**: Low, Medium, High
- **Event Type Filter**: flood, earthquake, strike, political, etc.
- **Country Filter**: 14+ countries
- **Real-Time Results**: Instant search results
- **Reset Functionality**: Clear all filters

### 📊 Analytics Page

- **Bar Charts**: Events by severity level
- **Pie Charts**: Distribution by event type & risk level
- **Country Analysis**: Top 10 affected countries with risk scores
- **Key Metrics**: Total events and severity breakdown
- **Auto-Refresh**: Updates every 30 minutes

### ℹ️ About Page

- **Project Overview**: Clear explanation of platform purpose
- **Risk Scoring Methodology**: Detailed algorithm breakdown
- **Technology Stack**: Frontend, backend, and DevOps tools
- **Data Sources & Process**: How data flows through system
- **Features List**: Complete feature set explanation

### 📱 Responsive Navbar

- **Navigation**: Home, Search, Analysis, About
- **Active State**: Current page indicator
- **Mobile-Friendly**: Collapses on small screens
- **Quick Access**: Brand clickable to return to home

---

## 🎯 Risk Scoring Algorithm

Events are scored on a scale of 0-100 based on:

| Event Type       | Base Score | Rationale                          |
| ---------------- | ---------- | ---------------------------------- |
| Epidemic         | +45        | Severe health & economic impact    |
| Earthquake       | +40        | Infrastructure damage, aftershocks |
| Fire             | +35        | Industrial/environmental impact    |
| Flood            | +30        | Logistics disruption               |
| Political Crisis | +25        | Regulatory impact                  |
| Industrial       | +25        | Supply chain disruption            |
| Strike/Labor     | +20        | Port/logistics disruption          |
| Weather          | +20        | Transportation delays              |
| Other            | +10        | Baseline assessment                |

**Additional Modifiers:**

- Negative news sentiment (tone < -5): +10 bonus points
- **Risk Levels**: HIGH (>60), MEDIUM (30-60), LOW (<30)

---

## 🔄 Data Flow

```
NewsAPI
   ↓ (Every Hour via node-cron)
newsService.js (Fetch & Classify)
   ↓
riskScoring.js (Score Events)
   ↓
MongoDB (Store Events)
   ↓
API Routes (Retrieve Data)
   ↓
React Frontend (Display)
   ↓
User Dashboard
```

---

## 🛠️ Technology Stack

### Frontend

- **React 19+** - UI Library
- **React Router v6** - Client-side routing
- **Vite** - Lightning-fast build tool
- **Recharts** - Beautiful charts & visualizations
- **Axios** - HTTP client
- **CSS3** - Modern styling with grid/flexbox

### Backend

- **Node.js + Express** - Server framework
- **MongoDB** - NoSQL database
- **Mongoose 7.5+** - ODM/schema validation
- **node-cron 3.0+** - Background job scheduling
- **NewsAPI** - News feed integration
- **CORS** - Cross-origin support
- **dotenv** - Environment variable management

### DevOps

- **npm** - Package management
- **Nodemon** - Development hot-reload
- **Git** - Version control
- **MongoDB Atlas** - Cloud database

---

## 🚀 Production Deployment

### Environment Variables for Production

**Backend (`server/.env`):**

```env
MONGODB_URI=<your-mongodb-prod-uri>
NEWS_API_KEY=<your-news-api-key>
PORT=8000
NODE_ENV=production
CRISIS_KEYWORDS=crisis,disaster,earthquake,flood,strike,protest
```

**Frontend (`client/.env.production`):**

```env
VITE_API_URL=https://your-api-domain.com
VITE_AUTO_REFRESH_INTERVAL=3600000
```

### Build Commands

```bash
# Frontend
cd client
npm run build
# Creates optimized build in client/dist/

# Backend
# No build needed for Node.js, deploy directly
```

---

## 📈 Future Enhancements

- ✅ WebSocket support for real-time updates
- ✅ Pagination for large datasets
- ✅ Dark/light mode toggle
- ✅ Event details page with full analysis
- ✅ User authentication and roles
- ✅ Event subscription/alerts via email
- ✅ Advanced sentiment analysis
- ✅ Multi-language support
- ✅ PDF export for reports
- ✅ API rate limiting and caching

---

## 🐛 Troubleshooting

### MongoDB Connection Error

```
Error: MONGODB_URI environment variable is not set!
```

**Fix:** Ensure `.env` has valid `MONGODB_URI`

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Fix:** Change PORT in `.env` or kill process on port 5000

### CORS Error

```
Access to XMLHttpRequest blocked by CORS policy
```

**Fix:** Ensure `VITE_API_URL` matches server address

### News Fetch Failing

```
Error: Cannot find module axios
```

**Fix:** Run `npm install` in server directory

### React Router Not Working

```
White page after navigation
```

**Fix:** Ensure client is running on http://localhost:5173

---

## 📝 API Response Examples

### Get All Events

```json
{
  "success": true,
  "count": 5,
  "total": 15,
  "events": [
    {
      "_id": "65abc123...",
      "title": "Earthquake Strikes Pacific Rim",
      "description": "A 6.8 magnitude earthquake...",
      "country": "Japan",
      "region": "Tokyo",
      "date": "2026-02-27T00:00:00.000Z",
      "severity": "High",
      "riskScore": 80,
      "riskLevel": "HIGH",
      "eventType": "earthquake",
      "source": "NewsAPI",
      "createdAt": "2026-03-02T10:30:00.000Z"
    }
  ]
}
```

### Get Analytics

```json
{
  "success": true,
  "analytics": {
    "totalEvents": 42,
    "severityCounts": { "High": 12, "Medium": 18, "Low": 12 },
    "severityStats": [
      { "_id": "High", "count": 12 },
      { "_id": "Medium", "count": 18 },
      { "_id": "Low", "count": 12 }
    ],
    "eventTypeStats": [
      { "_id": "flood", "count": 8 },
      { "_id": "earthquake", "count": 7 }
    ],
    "topCountries": [{ "_id": "Japan", "count": 5, "avgRiskScore": 75 }]
  }
}
```

---

## ☁️ Google Cloud Deployment (GCP)

### Quick Start

Deploy the entire application to Google Cloud Run in a few steps:

```bash
# 1. Authenticate with GCP
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

# 2. Enable required APIs
gcloud services enable run.googleapis.com containerregistry.googleapis.com

# 3. Run deployment script
chmod +x deploy-gcp.sh
./deploy-gcp.sh YOUR_PROJECT_ID us-central1
```

### Full Documentation

For detailed step-by-step deployment instructions, see **[GCP_DEPLOYMENT_GUIDE.md](GCP_DEPLOYMENT_GUIDE.md)**

Key topics covered:

- 🔧 GCP Project Setup
- 🗄️ MongoDB Atlas Configuration
- 🐳 Docker Image Building
- 🚀 Cloud Run Deployment
- 🔐 Secrets Management
- 📊 Monitoring & Scaling
- 🆘 Troubleshooting

### Files Included for Deployment

```
├── server/
│   ├── Dockerfile              ← Backend container
│   ├── .dockerignore           ← Docker build exclusions
│   ├── k8s-service.yaml        ← Kubernetes config
│   └── app.yaml                ← Cloud Run config
├── client/
│   ├── Dockerfile              ← Frontend container
│   ├── .dockerignore           ← Docker build exclusions
│   └── k8s-service.yaml        ← Kubernetes config
├── cloudbuild.yaml             ← CI/CD pipeline
├── deploy-gcp.sh               ← Automated deployment script
├── .gcloudignore               ← GCP ignore file
├── .env.gcp.example            ← GCP environment template
└── GCP_DEPLOYMENT_GUIDE.md     ← Complete deployment guide
```

### Architecture on GCP

```
┌─────────────────────────────────────────────────────────┐
│                  Google Cloud Run                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────────┐         ┌──────────────────┐    │
│  │   Frontend       │         │    Backend       │    │
│  │  (React/Vite)   │         │  (Express.js)    │    │
│  │  Port: 3000      │         │  Port: 5000      │    │
│  │  5 instances    │         │  10 instances    │    │
│  └─────────┬────────┘         └────────┬─────────┘    │
│            │                           │              │
│            └───────────┬───────────────┘              │
│                        │                              │
│                        ▼                              │
│              ┌──────────────────┐                     │
│              │  MongoDB Atlas   │                     │
│              │  (Cloud Hosted)  │                     │
│              └──────────────────┘                     │
└─────────────────────────────────────────────────────────┘

Data Flow:
  Frontend → Backend → MongoDB Atlas → GDELT API
```

### Key Features of GCP Deployment

✅ **Auto-scaling** - Automatically scales based on traffic  
✅ **Load balancing** - Built-in traffic distribution  
✅ **Global CDN** - Fast content delivery worldwide  
✅ **Monitoring** - Real-time logs and metrics  
✅ **Security** - HTTPS by default, secret management  
✅ **Cost-effective** - Pay only for what you use  
✅ **Easy updates** - Deploy new versions instantly

### Deployment Costs (Estimate)

- **Cloud Run**: ~$0.40/month (with auto-scaling)
- **Container Registry**: ~$0.10/month (for images)
- **MongoDB Atlas (Free tier)**: $0
- **Total**: ~$0.50/month

---

## 📞 Support & Feedback

For issues, feature requests, or questions:

1. Check the Troubleshooting section
2. Review API documentation above
3. Check browser console for errors
4. Verify all environment variables are set
5. For GCP deployment issues, see [GCP_DEPLOYMENT_GUIDE.md](GCP_DEPLOYMENT_GUIDE.md)

---

## 📄 License

Crisis Intelligence Platform v2.0 © 2026. All rights reserved.

---

## 🎉 You're All Set!

Your Crisis Intelligence Platform is now **fully dynamic, production-ready, and ready for GCP deployment**!

**Next Steps:**

1. ✅ Run `npm run dev` in server directory
2. ✅ Run `npm run dev` in client directory
3. ✅ Open http://localhost:5173
4. ✅ Explore the dashboard!
5. ✅ Deploy to GCP using [GCP_DEPLOYMENT_GUIDE.md](GCP_DEPLOYMENT_GUIDE.md)

Happy monitoring! 🌐📊
npm install # Only needed the first time
node server.js

```

You should see:
```

✅ Server is running on http://localhost:5000
📡 Events API: http://localhost:5000/api/events

````

> **Keep this terminal open.**

---

### Step 2 — Start the Frontend

Open a **second terminal** and run:

```bash
cd client
npm install      # Only needed the first time
npm run dev
````

You should see:

```
VITE ready in Xms
➜ Local: http://localhost:5173/
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ✅ What You'll See

- A dark-themed dashboard with:
  - 📊 Summary stats: Total / High / Medium / Low risk events
  - 🔴 Red alert banner when any event scores above 60
  - 🃏 Event cards with animated risk score bars

---

## 🧮 Risk Scoring Rules

| Condition              | Points Added |
| ---------------------- | ------------ |
| Event type: earthquake | +40          |
| Event type: flood      | +30          |
| Event type: protest    | +20          |
| Event type: other      | +10          |
| News tone < -5         | +10 extra    |
| **Maximum score**      | **100**      |

| Score Range | Risk Level |
| ----------- | ---------- |
| > 60        | 🔴 HIGH    |
| 31 – 60     | 🟡 MEDIUM  |
| 0 – 30      | 🟢 LOW     |

---

## 🔌 API Reference

| Method | Endpoint      | Description                         |
| ------ | ------------- | ----------------------------------- |
| GET    | `/api/events` | Returns all events with risk scores |

**Example response:**

```json
{
  "success": true,
  "count": 8,
  "events": [
    {
      "id": 1,
      "title": "Massive Flooding in Southeast Asia",
      "type": "flood",
      "risk_score": 40,
      "risk_level": "MEDIUM",
      ...
    }
  ]
}
```

---

## 🛠 Tech Stack

| Layer    | Technology        |
| -------- | ----------------- |
| Frontend | React 18 + Vite   |
| Styling  | Vanilla CSS       |
| HTTP     | Axios             |
| Backend  | Node.js + Express |
| Data     | JSON file (mock)  |

---

## ☁️ Future: Deploy to Google Cloud Platform

When ready to deploy:

1. **Backend** → Google Cloud Run (containerise with Docker)
2. **Frontend** → Firebase Hosting or Cloud Run
3. **Data** → Replace `mockEvents.json` with Firestore or Cloud SQL

---

_Built for local development — 2026_
