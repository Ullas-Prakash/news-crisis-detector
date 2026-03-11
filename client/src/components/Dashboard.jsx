// ─────────────────────────────────────────────────────────────
// components/Dashboard.jsx
//
// The main dashboard component.
// It:
//  - Fetches events from the backend when it first loads
//  - Shows loading and error states
//  - Displays summary statistics (total events, high-risk count)
//  - Renders AlertBanner for high-risk events
//  - Renders an EventCard for each event
// ─────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { fetchEvents } from "../services/api";
import EventCard from "./EventCard";
import AlertBanner from "./AlertBanner";

function Dashboard() {
  // State: list of all events returned from the API
  const [events, setEvents] = useState([]);

  // State: true while we are waiting for the API response
  const [loading, setLoading] = useState(true);

  // State: holds an error message string if the fetch fails
  const [error, setError] = useState(null);

  // useEffect runs once when the component mounts (like componentDidMount)
  useEffect(() => {
    // Define an async function inside useEffect (can't make useEffect itself async)
    async function loadEvents() {
      try {
        setLoading(true);    // Show the loading spinner
        const data = await fetchEvents(); // Call our API service
        setEvents(data);     // Store the events in state
      } catch (err) {
        // If the fetch fails, store an error message
        setError("Could not connect to the server. Make sure the backend is running on port 5000.");
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);   // Always hide the spinner when done
      }
    }

    loadEvents();
  }, []); // Empty array = run only once on mount

  // ── Derived data ─────────────────────────────────────────
  // Filter to just the HIGH risk events (used for AlertBanner and stats)
  const highRiskEvents = events.filter((e) => e.risk_level === "HIGH");
  const mediumRiskCount = events.filter((e) => e.risk_level === "MEDIUM").length;

  // ── Render ───────────────────────────────────────────────
  // Show loading spinner
  if (loading) {
    return (
      <div className="status-container">
        <div className="spinner" aria-label="Loading events" />
        <p>Fetching crisis events…</p>
      </div>
    );
  }

  // Show error message
  if (error) {
    return (
      <div className="status-container error-box">
        <span className="error-icon">❌</span>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Alert banner — only visible when HIGH risk events exist */}
      <AlertBanner highRiskEvents={highRiskEvents} />

      {/* Summary stats bar */}
      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-value">{events.length}</span>
          <span className="stat-label">Total Events</span>
        </div>
        <div className="stat-card stat-high">
          <span className="stat-value">{highRiskEvents.length}</span>
          <span className="stat-label">🔴 High Risk</span>
        </div>
        <div className="stat-card stat-medium">
          <span className="stat-value">{mediumRiskCount}</span>
          <span className="stat-label">🟡 Medium Risk</span>
        </div>
        <div className="stat-card stat-low">
          <span className="stat-value">{events.length - highRiskEvents.length - mediumRiskCount}</span>
          <span className="stat-label">🟢 Low Risk</span>
        </div>
      </div>

      {/* Section heading */}
      <h2 className="section-heading">Live Event Feed</h2>

      {/* Grid of event cards */}
      <div className="events-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
