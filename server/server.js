// ─────────────────────────────────────────────────────────────
// server.js – Entry point for the backend
// Compatible with Docker + Google Cloud Run
// ─────────────────────────────────────────────────────────────

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import routes and background jobs
const eventsRouter = require("./routes/events");
const { startNewsIngestionJob } = require("./jobs/newsIngestionJob");
const { seedDatabase } = require("./seed");

// Create Express app
const app = express();

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Database Connection ───────────────────────────────────────
async function connectDatabase() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;

    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI environment variable is not set!");
    }

    console.log("🔗 Connecting to MongoDB...");

    await mongoose.connect(MONGODB_URI);

    console.log("✅ MongoDB connected successfully!");

    // Seed database if empty
    await seedDatabase();

    // Start background ingestion job
    startNewsIngestionJob();

  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    console.error("⚠️ Server will continue running without database.");
  }
}

// ── Routes ────────────────────────────────────────────────────

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "🌍 Crisis Intelligence Platform API is running!",
    version: "2.0.0",
    status: "healthy",
  });
});

// Events API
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

// ── Start Server ──────────────────────────────────────────────

// Cloud Run provides PORT automatically
const PORT = process.env.PORT || 8080;

async function startServer() {
  try {
    // Connect database first
    await connectDatabase();

    // Start Express server
    app.listen(PORT, "0.0.0.0", () => {
      console.log("\n" + "═".repeat(60));
      console.log("✅ Crisis Intelligence Platform is ONLINE");
      console.log("═".repeat(60));
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📡 API endpoint: /api/events`);
      console.log(`📊 Analytics: /api/events/analytics`);
      console.log(`🔍 Search: /api/events/search`);
      console.log("═".repeat(60) + "\n");
    });

  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
}

// Start application
startServer();