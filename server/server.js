// ─────────────────────────────────────────────────────────────
// server.js  –  Entry point for the backend
//
// This file:
//  1. Loads environment variables from .env
//  2. Creates an Express web server
//  3. Connects to MongoDB
//  4. Sets up CORS and JSON middleware
//  5. Seeds initial database data
//  6. Starts background news ingestion job
//  7. Registers API routes
//  8. Starts listening on specified port
// ─────────────────────────────────────────────────────────────

// Load environment variables from .env file
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import routes and jobs
const eventsRouter = require("./routes/events");
const { startNewsIngestionJob } = require("./jobs/newsIngestionJob");
const { seedDatabase } = require("./seed");

// Create the Express application
const app = express();

// ── Middleware ────────────────────────────────────────────────
// cors() lets our React frontend (on port 5173) call this server
app.use(cors());

// express.json() lets the server read JSON from request bodies
app.use(express.json());

// ── Database Connection ───────────────────────────────────────
async function connectDatabase() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;

    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI environment variable is not set!");
    }

    console.log("🔗 Connecting to MongoDB...");

    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected successfully!");

    // Seed database with sample data if empty
    await seedDatabase();

    // Start the background news ingestion job
    startNewsIngestionJob();
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    console.error("Database operations will be unavailable");
    // Don't exit - allow server to run without database for testing
  }
}

// ── Routes ────────────────────────────────────────────────────
// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    message: "🌍 Crisis Intelligence Platform API is running!",
    version: "2.0.0",
    features: [
      "MongoDB Integration",
      "Live News Ingestion",
      "Risk Scoring",
      "Analytics",
      "Advanced Search",
    ],
  });
});

// Events API routes
app.use("/api/events", eventsRouter);

// ── Error Handling ────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// ── Start the server ──────────────────────────────────────────
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Connect to database
    await connectDatabase();

    // Start listening
    app.listen(PORT, () => {
      console.log(`\n${"═".repeat(60)}`);
      console.log(`✅ Crisis Intelligence Platform is ONLINE`);
      console.log(`${"═".repeat(60)}`);
      console.log(`🚀 Server: http://localhost:${PORT}`);
      console.log(`📡 API: http://localhost:${PORT}/api/events`);
      console.log(`📊 Analytics: http://localhost:${PORT}/api/events/analytics`);
      console.log(`🔍 Search: http://localhost:${PORT}/api/events/search`);
      console.log(`${"═".repeat(60)}\n`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

// Start the server
startServer();
