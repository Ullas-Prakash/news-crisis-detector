import { useState, useEffect, useMemo } from "react";
import { useEvents } from "../hooks/useEvents";
import EventCard from "../components/EventCard";
import AlertBanner from "../components/AlertBanner";
import "../styles/Home.css";

function Home() {
  const { events = [], loading, error, refetch } = useEvents();
  const [sortBy, setSortBy] = useState("date");

  // Sorted Events (Derived State via useMemo)
  const sortedEvents = useMemo(() => {
    if (!events || events.length === 0) return [];

    const sorted = [...events];

    if (sortBy === "riskScore") {
      sorted.sort((a, b) => b.riskScore - a.riskScore);
    } else if (sortBy === "date") {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "severity") {
      const severityOrder = { High: 0, Medium: 1, Low: 2 };
      sorted.sort(
        (a, b) =>
          (severityOrder[a.severity] ?? 3) -
          (severityOrder[b.severity] ?? 3)
      );
    }

    return sorted;
  }, [events, sortBy]);

  // Summary Stats (Derived via useMemo)
  const summary = useMemo(() => {
    const counts = {
      high: 0,
      medium: 0,
      low: 0,
      total: events.length,
    };

    events.forEach((event) => {
      if (event.severity === "High") counts.high++;
      else if (event.severity === "Medium") counts.medium++;
      else if (event.severity === "Low") counts.low++;
    });

    return counts;
  }, [events]);

  // Auto-refresh every 15 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("🔄 Auto-refreshing events...");
      refetch();
    }, 15 * 60 * 1000);

    return () => clearInterval(interval);
  }, [refetch]);

  const highSeverityEvents = useMemo(
    () => events.filter((e) => e.severity === "High"),
    [events]
  );

  if (error) {
    return (
      <div className="page-container">
        <div className="error-state">
          <h2>⚠️ Error Loading Events</h2>
          <p>{error}</p>
          <button onClick={refetch} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container home-page">
      {highSeverityEvents.length > 0 && (
        <AlertBanner events={highSeverityEvents} />
      )}

      <div className="page-header">
        <h1>🌍 Global Crisis Monitor</h1>
        <p>Real-time threat intelligence and risk assessment</p>
      </div>

      <div className="summary-stats">
        <div className="stat-card stat-total">
          <div className="stat-number">{summary.total}</div>
          <div className="stat-label">Total Events</div>
        </div>
        <div className="stat-card stat-high">
          <div className="stat-number">{summary.high}</div>
          <div className="stat-label">🔴 High Severity</div>
        </div>
        <div className="stat-card stat-medium">
          <div className="stat-number">{summary.medium}</div>
          <div className="stat-label">🟠 Medium Severity</div>
        </div>
        <div className="stat-card stat-low">
          <div className="stat-number">{summary.low}</div>
          <div className="stat-label">🟡 Low Severity</div>
        </div>
      </div>

      <div className="home-controls">
        <div className="sort-controls">
          <label htmlFor="sortBy">Sort by:</label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="riskScore">Risk Score (High to Low)</option>
            <option value="severity">Severity Level</option>
            <option value="date">Date (Latest First)</option>
          </select>
        </div>

        <button
          onClick={refetch}
          className="btn btn-secondary"
          disabled={loading}
        >
          {loading ? "Loading..." : "🔄 Refresh"}
        </button>
      </div>

      <div className="events-section">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading crisis events...</p>
          </div>
        ) : sortedEvents.length > 0 ? (
          <div className="events-grid">
            {sortedEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No crisis events found.</p>
          </div>
        )}
      </div>

      <div className="last-updated">
        <p>⏱️ Last updated: {new Date().toLocaleString()}</p>
        <p className="update-info">
          Auto-refresh every 15 minutes
        </p>
      </div>
    </div>
  );
}

export default Home;