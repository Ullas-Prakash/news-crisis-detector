import { useState } from "react";
import { useSearch } from "../hooks/useEvents";
import EventCard from "../components/EventCard";
import "../styles/Search.css";

function Search() {
  const [keyword, setKeyword] = useState("");
  const [filters, setFilters] = useState({
    severity: "",
    eventType: "",
    country: "",
  });

  const { results, loading, error, search } = useSearch(keyword, filters);

  const handleSearchChange = (e) => {
    setKeyword(e.target.value);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setKeyword("");
    setFilters({
      severity: "",
      eventType: "",
      country: "",
    });
  };

  const eventTypesOptions = [
    "flood",
    "earthquake",
    "strike",
    "political",
    "weather",
    "fire",
    "industrial",
    "epidemic",
    "other",
  ];

  const severityOptions = ["Low", "Medium", "High"];

  const countries = [
    "USA",
    "Japan",
    "Brazil",
    "Germany",
    "Saudi Arabia",
    "Vietnam",
    "Thailand",
    "Taiwan",
    "India",
    "UK",
    "China",
    "Mexico",
    "France",
    "Australia",
  ];

  return (
    <div className="page-container search-page">
      <div className="page-header">
        <h1>🔍 Advanced Search</h1>
        <p>Filter and search crisis events across multiple criteria</p>
      </div>

      {/* Search Filters */}
      <div className="search-container">
        <div className="search-filters">
          {/* Keyword Search */}
          <div className="search-group">
            <label htmlFor="keyword">Keyword Search</label>
            <input
              id="keyword"
              type="text"
              placeholder="Search by title or description..."
              value={keyword}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>

          {/* Filter Row 1 */}
          <div className="filter-row">
            <div className="filter-group">
              <label htmlFor="severity">Severity</label>
              <select
                id="severity"
                name="severity"
                value={filters.severity}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Severities</option>
                {severityOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="eventType">Event Type</label>
              <select
                id="eventType"
                name="eventType"
                value={filters.eventType}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Types</option>
                {eventTypesOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="country">Country</label>
              <select
                id="country"
                name="country"
                value={filters.country}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Countries</option>
                {countries.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="filter-actions">
            <button onClick={search} className="btn btn-primary" disabled={loading}>
              {loading ? "Searching..." : "🔍 Search"}
            </button>
            <button onClick={handleReset} className="btn btn-secondary">
              ↺ Reset
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="search-results">
          {error && (
            <div className="error-state">
              <p>⚠️ {error}</p>
            </div>
          )}

          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Searching events...</p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <div>
              <h2>
                Found {results.length} event{results.length !== 1 ? "s" : ""}
              </h2>
              <div className="events-grid">
                {results.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            </div>
          )}

          {!loading && results.length === 0 && (keyword || Object.values(filters).some((v) => v)) && (
            <div className="empty-state">
              <p>No events found matching your criteria.</p>
              <p>Try adjusting your filters or search term.</p>
            </div>
          )}

          {!loading && results.length === 0 && !keyword && !Object.values(filters).some((v) => v) && (
            <div className="empty-state">
              <p>Enter a search term or apply filters to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;
