// ─────────────────────────────────────────────────────────────
// routes/events.js
//
// This file defines the API routes related to "events".
// Routes:
//   GET /api/events           → Get all events (optional filters/pagination)
//   GET /api/events/search    → Search events by keyword
//   GET /api/events/analytics → Get analytics data for charts
//   GET /api/events/:id       → Get single event by ID
//   POST /api/events          → Create new event (admin only)
//   PUT /api/events/:id       → Update event (admin only)
//   DELETE /api/events/:id    → Delete event (admin only)
// ─────────────────────────────────────────────────────────────

const express = require("express");
const router = express.Router();
const {
  getAllEvents,
  searchEvents,
  getAnalytics,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

// Get all events with optional filters
router.get("/", getAllEvents);

// Search events by keyword
router.get("/search", searchEvents);

// Get analytics data
router.get("/analytics", getAnalytics);

// Get single event by ID (must be after other routes to avoid conflicts)
router.get("/:id", getEventById);

// Create new event
router.post("/", createEvent);

// Update event
router.put("/:id", updateEvent);

// Delete event
router.delete("/:id", deleteEvent);

// Export the router so server.js can use it
module.exports = router;
