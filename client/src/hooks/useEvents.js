import { useState, useEffect, useCallback } from "react";
import { fetchEvents, searchEvents, getAnalytics } from "../services/api";

/**
 * Hook: Fetch all events
 */
export function useEvents(filters = null) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchEvents(filters || {});
      setEvents(data);
      setError(null);
    } catch (err) {
      console.error("Error loading events:", err);
      setError(err.message || "Failed to load events");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  return {
    events,
    loading,
    error,
    refetch: loadEvents,
  };
}

/**
 * Hook: Search events
 */
export function useSearch(keyword = "", filters = {}) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const performSearch = useCallback(async () => {
    if (!keyword && !Object.keys(filters).length) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      const data = await searchEvents({
        keyword,
        ...filters,
      });
      setResults(data);
      setError(null);
    } catch (err) {
      console.error("Error searching:", err);
      setError(err.message || "Search failed");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [keyword, filters]);

  useEffect(() => {
    performSearch();
  }, [performSearch]);

  return {
    results,
    loading,
    error,
    search: performSearch,
  };
}

/**
 * Hook: Fetch analytics
 */
export function useAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAnalytics();
      setAnalytics(data);
      setError(null);
    } catch (err) {
      console.error("Error loading analytics:", err);
      setError(err.message || "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();

    const interval = setInterval(loadAnalytics, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [loadAnalytics]);

  return {
    analytics,
    loading,
    error,
  };
}