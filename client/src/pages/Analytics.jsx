import { useAnalytics } from "../hooks/useEvents";
import "../styles/Analytics.css";

function Analytics() {
  const { analytics, loading, error } = useAnalytics();

  if (error) {
    return (
      <div className="page-container">
        <div className="error-state">
          <h2>⚠️ Error Loading Analytics</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container analytics-page">
      <div className="page-header">
        <h1>📊 Crisis Analytics Dashboard</h1>
        <p>Comprehensive analysis of global crisis events and trends</p>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading analytics...</p>
        </div>
      ) : analytics ? (
        <>
          {/* Key Metrics */}
          <div className="metrics-section">
            <div className="metric-card">
              <div className="metric-label">Total Events</div>
              <div className="metric-value">{analytics.totalEvents || 0}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">🔴 High Severity</div>
              <div className="metric-value">{analytics.severityCounts.High || 0}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">🟠 Medium Severity</div>
              <div className="metric-value">{analytics.severityCounts.Medium || 0}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">🟡 Low Severity</div>
              <div className="metric-value">{analytics.severityCounts.Low || 0}</div>
            </div>
          </div>

          {/* Progress Bars Section */}
          <div className="charts-section">
            {/* Severity Distribution - Progress Bars */}
            <div className="chart-card">
              <h2>Events by Severity Level</h2>
              {analytics.severityStats && analytics.severityStats.length > 0 ? (
                <div className="progress-bars-container">
                  {analytics.severityStats.map((stat, index) => {
                    const maxCount = Math.max(...analytics.severityStats.map(s => s.count));
                    const percentage = (stat.count / maxCount) * 100;
                    const colors = {
                      High: "#ff6b6b",
                      Medium: "#ffc658",
                      Low: "#51cf66",
                    };
                    const barColor = colors[stat._id] || "#8884d8";

                    return (
                      <div key={index} className="progress-bar-item">
                        <div className="progress-label">
                          <span className="severity-name">{stat._id} Severity</span>
                          <span className="progress-count">{stat.count}</span>
                        </div>
                        <div className="progress-bar-wrapper">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${percentage}%`,
                              backgroundColor: barColor,
                            }}
                          >
                            <span className="progress-percentage">{percentage.toFixed(1)}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="no-data">No severity data available</p>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="empty-state">
          <p>No analytics data available.</p>
        </div>
      )}
    </div>
  );
}

export default Analytics;
