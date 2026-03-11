const mongoose = require("mongoose");

// Define the Event schema for MongoDB
const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
      index: true,
    },
    region: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    severity: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
      index: true,
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
      index: true,
    },
    eventType: {
      type: String,
      enum: [
        "flood",
        "earthquake",
        "strike",
        "political",
        "weather",
        "fire",
        "industrial",
        "epidemic",
        "other",
      ],
      required: true,
      index: true,
    },
    riskLevel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      required: true,
    },
    tone: {
      type: Number,
      default: 0,
    },
    source: {
      type: String,
      default: "GDELT",
    },
    newsUrl: {
      type: String,
      default: null,
    },
    imageUrl: {
      type: String,
      default: null,
    },
    // Prevent duplicate events based on title and date
    titleDateHash: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient querying
eventSchema.index({ country: 1, severity: 1, eventType: 1 });
eventSchema.index({ riskScore: -1, date: -1 });

// Create the Event model from the schema
const Event = mongoose.model("Event", eventSchema);

module.exports = Event;
