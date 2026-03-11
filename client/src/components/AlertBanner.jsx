// ─────────────────────────────────────────────────────────────
// components/AlertBanner.jsx
//
// This component shows a prominent red banner at the top of the
// page when there are HIGH risk events.
// It only renders if there is at least one HIGH risk event.
// ─────────────────────────────────────────────────────────────

function AlertBanner({ highRiskEvents }) {
  // If there are no high-risk events, render nothing
  if (!highRiskEvents || highRiskEvents.length === 0) {
    return null;
  }

  return (
    <div className="alert-banner" role="alert" aria-live="assertive">
      {/* Warning icon + message */}
      <span className="alert-icon">⚠️</span>
      <span className="alert-text">
        <strong>{highRiskEvents.length} HIGH RISK ALERT{highRiskEvents.length > 1 ? "S" : ""}</strong>
        {" — "}
        {/* List the titles of high-risk events */}
        {highRiskEvents.map((e) => e.title).join(" | ")}
      </span>
    </div>
  );
}

export default AlertBanner;
