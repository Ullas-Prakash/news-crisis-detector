// ─────────────────────────────────────────────────────────────
// components/EventCard.jsx
//
// This component displays a single crisis event as a card.
// It shows: title, region, type, date, description,
//           and a colour-coded risk badge with score bar.
// ─────────────────────────────────────────────────────────────

function EventCard({ event }) {
  // Choose a CSS class based on the risk level
  const riskClass = event.riskLevel === "HIGH"
    ? "risk-high"
    : event.riskLevel === "MEDIUM"
      ? "risk-medium"
      : "risk-low";

  // Map event types to emoji icons
  const typeIcon = {
    flood: "🌊",
    earthquake: "🌍",
    strike: "✊",
    political: "🏛️",
    weather: "🌨️",
    fire: "🔥",
    industrial: "🏭",
    epidemic: "🦠",
    other: "📰",
  }[event.eventType] || "📰";

  // Format date
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className={`event-card ${riskClass}`} id={`event-${event._id}`}>
      {/* Card header: icon + title + risk badge */}
      <div className="card-header">
        <span className="event-type-icon">{typeIcon}</span>
        <h3 className="event-title">{event.title}</h3>
        <span className={`risk-badge badge-${riskClass}`}>
          {event.riskLevel}
        </span>
      </div>

      {/* Card meta: country, region, and date */}
      <div className="card-meta">
        <span>📍 {event.country}</span>
        <span>📅 {formattedDate}</span>
        <span>🏷️ {event.eventType}</span>
      </div>

      {/* Event description */}
      <p className="event-description">{event.description}</p>

      {/* Risk score bar */}
      <div className="risk-score-row">
        <span className="risk-score-label">Risk Score</span>
        <div className="risk-bar-bg">
          <div
            className={`risk-bar-fill ${riskClass}`}
            style={{ width: `${event.riskScore}%` }}
          />
        </div>
        <span className="risk-score-value">{event.riskScore}/100</span>
      </div>

      {/* Severity Badge */}
      <div style={{ marginTop: "0.5rem" }}>
        <span
          style={{
            fontSize: "0.75rem",
            padding: "0.25rem 0.75rem",
            background: event.severity === "High" ? "#ffe5e5" : event.severity === "Medium" ? "#fff4e5" : "#e5f9e5",
            color: event.severity === "High" ? "#c0392b" : event.severity === "Medium" ? "#d68910" : "#27ae60",
            borderRadius: "4px",
            display: "inline-block",
          }}
        >
          Severity: {event.severity}
        </span>
      </div>
    </div>
  );
}

export default EventCard;
