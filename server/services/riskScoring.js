// ─────────────────────────────────────────────────────────────
// services/riskScoring.js
//
// This file contains the logic to calculate a "risk score"
// for each news/event. The score is a simple number from 0–100.
// Based on the score we also assign a risk level: LOW, MEDIUM, HIGH.
// ─────────────────────────────────────────────────────────────

/**
 * scoreEvent - Takes a single event object and returns it
 * with two extra fields: risk_score and risk_level.
 *
 * Scoring rules:
 *  • event type "earthquake" → +40 points
 *  • event type "epidemic"   → +45 points
 *  • event type "fire"       → +35 points
 *  • event type "flood"      → +30 points
 *  • event type "industrial" → +25 points
 *  • event type "political"  → +25 points
 *  • event type "strike"     → +20 points
 *  • event type "weather"    → +20 points
 *  • (any other type)        → +10 points (base score)
 *  • GDELT tone < -5         → +10 extra points (very negative sentiment)
 *
 * Risk levels:
 *  • score > 60 → HIGH
 *  • score > 30 → MEDIUM
 *  • else       → LOW
 *
 * @param {Object} event - A single event from GDELT API
 * @returns {Object} The same event, augmented with riskScore and riskLevel
 */
function scoreEvent(event) {
  // Start with a base score of 0
  let score = 0;

  // Add points based on event type
  if (event.eventType === "earthquake") {
    score += 40;
  } else if (event.eventType === "flood") {
    score += 30;
  } else if (event.eventType === "fire") {
    score += 35;
  } else if (event.eventType === "epidemic") {
    score += 45;
  } else if (event.eventType === "political") {
    score += 25;
  } else if (event.eventType === "strike") {
    score += 20;
  } else if (event.eventType === "weather") {
    score += 20;
  } else if (event.eventType === "industrial") {
    score += 25;
  } else {
    // Default base score for any other type
    score += 10;
  }

  // Add extra points if the tone of the news is very negative
  // Tone is a number; more negative means worse sentiment
  if (event.tone && event.tone < -5) {
    score += 10;
  }

  // Cap the score at 100 so it never exceeds our maximum
  score = Math.min(score, 100);

  // Determine the risk level string based on score
  let riskLevel;
  if (score > 60) {
    riskLevel = "HIGH";
  } else if (score > 30) {
    riskLevel = "MEDIUM";
  } else {
    riskLevel = "LOW";
  }

  // Determine severity based on risk level
  let severity;
  if (riskLevel === "HIGH") {
    severity = "High";
  } else if (riskLevel === "MEDIUM") {
    severity = "Medium";
  } else {
    severity = "Low";
  }

  // Return the original event object plus the new fields
  return {
    ...event,
    riskScore: score,
    riskLevel: riskLevel,
    severity: severity,
  };
}

/**
 * scoreAllEvents - Applies scoreEvent() to an array of events.
 *
 * @param {Array} events - Array of raw event objects
 * @returns {Array} Array of events each with risk_score and risk_level
 */
function scoreAllEvents(events) {
  return events.map(scoreEvent);
}

// Export the functions so other files can use them
module.exports = { scoreEvent, scoreAllEvents };
