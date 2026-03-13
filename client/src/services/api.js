// ─────────────────────────────────────────────────────────────
// services/api.js
//
// This file handles all communication with the backend API.
// It provides functions to fetch events, search, and get analytics.
// ─────────────────────────────────────────────────────────────

import axios from "axios";

// The base URL of our backend server
const API_BASE_URL = import.meta.env.VITE_API_URL || "https://crisis-server-427314166006.us-central1.run.app";
 ;

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
});

/**
 * Fetch all events with optional filters
 * @param {Object} filters - Query filters (severity, eventType, country, etc.)
 * @returns {Array} Array of event objects
 */
export async function fetchEvents(filters = {}) {
  try {
    const response = await api.get("/events", {
      params: {
        
        limit: 100,
        ...filters,
      },
    });
    return response.data.events || [];
  } catch (error) {
    console.error("Error fetching events:", error.message);
    throw error;
  }
}

/**
 * Search events by keyword and filters
 * @param {Object} searchParams - Keyword and filters
 * @returns {Array} Array of matching event objects
 */
export async function searchEvents(searchParams = {}) {
  try {
    const response = await api.get("/events/search", {
      params: searchParams,
    });
    return response.data.events || [];
  } catch (error) {
    console.error("Error searching events:", error.message);
    throw error;
  }
}

/**
 * Get analytics data for charts
 * @returns {Object} Analytics data with statistics
 */
export async function getAnalytics() {
  try {
    const response = await api.get("/events/analytics");
    return response.data.analytics;
  } catch (error) {
    console.error("Error fetching analytics:", error.message);
    throw error;
  }
}

/**
 * Get a single event by ID
 * @param {String} id - Event ID
 * @returns {Object} Event object
 */
export async function getEventById(id) {
  try {
    const response = await api.get(`/events/${id}`);
    return response.data.event;
  } catch (error) {
    console.error("Error fetching event:", error.message);
    throw error;
  }
}

/**
 * Create a new event
 * @param {Object} eventData - Event data
 * @returns {Object} Created event object
 */
export async function createEvent(eventData) {
  try {
    const response = await api.post("/events", eventData);
    return response.data.event;
  } catch (error) {
    console.error("Error creating event:", error.message);
    throw error;
  }
}

export default api;
