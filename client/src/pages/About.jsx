import "../styles/About.css";

function About() {
  return (
    <div className="page-container about-page">
      <div className="page-header">
        <h1>ℹ️ About Crisis Intelligence Platform</h1>
        <p>Understanding global crisis risks and supply chain impacts</p>
      </div>

      <div className="about-content">
        {/* Project Overview */}
        <section className="about-section">
          <h2>🌍 Project Overview</h2>
          <p>
            The Crisis Intelligence Platform is a real-time monitoring and analysis system
            designed to track global crisis events, assess their supply chain impact, and
            provide actionable risk intelligence to businesses and organizations.
          </p>
          <p>
            By integrating live news feeds, advanced risk scoring algorithms, and intuitive
            visualization tools, we help stakeholders understand and respond to global threats
            more effectively.
          </p>
        </section>

        {/* Key Features */}
        <section className="about-section">
          <h2>✨ Key Features</h2>
          <ul className="features-list">
            <li>
              <strong>Real-Time News Integration:</strong> Automated fetching of crisis-related
              news from NewsAPI
            </li>
            <li>
              <strong>Advanced Risk Scoring:</strong> Proprietary algorithms that evaluate severity,
              location, type, and sentiment
            </li>
            <li>
              <strong>Database-Driven Platform:</strong> MongoDB-backed system for scalable event
              storage and retrieval
            </li>
            <li>
              <strong>Interactive Search:</strong> Advanced filtering by severity, event type,
              country, and keywords
            </li>
            <li>
              <strong>Analytics Dashboard:</strong> Visual insights into crisis patterns and trends
            </li>
            <li>
              <strong>Auto-Refresh:</strong> Automatic updates every 15 minutes to keep data current
            </li>
          </ul>
        </section>

        {/* Risk Scoring Methodology */}
        <section className="about-section">
          <h2>📈 Risk Scoring Methodology</h2>
          <p>
            Our risk scoring system assigns each event a score from 0-100 based on multiple factors:
          </p>

          <div className="methodology-table">
            <table>
              <thead>
                <tr>
                  <th>Event Type</th>
                  <th>Base Score</th>
                  <th>Rationale</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Earthquake</td>
                  <td>+40</td>
                  <td>High infrastructure impact, unpredictable aftershocks</td>
                </tr>
                <tr>
                  <td>Epidemic</td>
                  <td>+45</td>
                  <td>Severe health and economic consequences</td>
                </tr>
                <tr>
                  <td>Fire</td>
                  <td>+35</td>
                  <td>Major industrial/environmental impact</td>
                </tr>
                <tr>
                  <td>Flood</td>
                  <td>+30</td>
                  <td>Widespread logistics disruption</td>
                </tr>
                <tr>
                  <td>Political Crisis</td>
                  <td>+25</td>
                  <td>Regulatory and trade impacts</td>
                </tr>
                <tr>
                  <td>Industrial Incident</td>
                  <td>+25</td>
                  <td>Supply chain and manufacturing disruption</td>
                </tr>
                <tr>
                  <td>Strike/Labor Action</td>
                  <td>+20</td>
                  <td>Direct port/logistics disruption</td>
                </tr>
                <tr>
                  <td>Weather Event</td>
                  <td>+20</td>
                  <td>Transportation and logistics delays</td>
                </tr>
                <tr>
                  <td>Other Events</td>
                  <td>+10</td>
                  <td>Baseline risk assessment</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <strong>Additional Modifiers:</strong>
          </p>
          <ul>
            <li>Negative news sentiment (tone &lt; -5): +10 bonus points</li>
            <li>Risk levels: HIGH (&gt;60), MEDIUM (30-60), LOW (&lt;30)</li>
          </ul>
        </section>

        {/* Tech Stack */}
        <section className="about-section">
          <h2>⚙️ Technology Stack</h2>
          <div className="tech-stack-grid">
            <div className="tech-card">
              <h3>Frontend</h3>
              <ul>
                <li>React 19+</li>
                <li>React Router v6</li>
                <li>Vite (Build Tool)</li>
                <li>Recharts (Analytics)</li>
                <li>Axios (HTTP Client)</li>
              </ul>
            </div>

            <div className="tech-card">
              <h3>Backend</h3>
              <ul>
                <li>Node.js + Express</li>
                <li>MongoDB</li>
                <li>Mongoose (ODM)</li>
                <li>node-cron (Scheduling)</li>
                <li>NewsAPI Integration</li>
              </ul>
            </div>

            <div className="tech-card">
              <h3>DevOps & Tools</h3>
              <ul>
                <li>npm (Package Manager)</li>
                <li>Git (Version Control)</li>
                <li>Nodemon (Development)</li>
                <li>CORS (Cross-Origin)</li>
                <li>Environment Variables</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Data Sources */}
        <section className="about-section">
          <h2>📰 Data Sources</h2>
          <ul>
            <li>
              <strong>NewsAPI:</strong> Primary source for global crisis news and events
            </li>
            <li>
              <strong>Content Analysis:</strong> Automatic event classification and location extraction
            </li>
            <li>
              <strong>Sentiment Analysis:</strong> News tone assessment for risk severity
            </li>
            <li>
              <strong>Database Cache:</strong> Deduplicated events stored in MongoDB for historical analysis
            </li>
          </ul>
        </section>

        {/* How It Works */}
        <section className="about-section">
          <h2>🔄 How It Works</h2>
          <ol className="process-list">
            <li>
              <strong>News Fetching:</strong> Every hour, the system queries NewsAPI for crisis-related
              news using targeted keywords
            </li>
            <li>
              <strong>Event Classification:</strong> Articles are analyzed to extract event type,
              location, and severity indicators
            </li>
            <li>
              <strong>Risk Scoring:</strong> Each event is scored using our proprietary algorithm
              to assess supply chain impact
            </li>
            <li>
              <strong>Deduplication:</strong> Events are checked against the database to prevent
              duplicate entries
            </li>
            <li>
              <strong>Storage:</strong> New events are saved to MongoDB with complete metadata
            </li>
            <li>
              <strong>Visualization:</strong> Users can access real-time dashboards, search, and
              analyze trends
            </li>
          </ol>
        </section>

        {/* Contact & Support */}
        <section className="about-section">
          <h2>📞 Support & Feedback</h2>
          <p>
            Have questions or feedback about the Crisis Intelligence Platform? We'd love to hear from you!
          </p>
          <p>
            This platform is continuously being improved with new features including WebSocket
            real-time updates, advanced pagination, and dark mode support.
          </p>
        </section>

        {/* Footer Info */}
        <div className="about-footer">
          <p>
            <strong>Version:</strong> 2.0.0 | <strong>Last Updated:</strong> March 2, 2026
          </p>
          <p>Crisis Intelligence Platform © 2026. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default About;
