const Event = require("../models/Event");

/**
 * Get all events with optional filtering and sorting
 */
async function getAllEvents(req, res) {
  try {
    const {
      severity,
      eventType,
      country,
      sortBy = "riskScore",
      order = "-1",
      limit = 100,
      skip = 0,
    } = req.query;

    // Build filter object
    const filter = {};
    if (severity) filter.severity = severity;
    if (eventType) filter.eventType = eventType;
    if (country) filter.country = { $regex: country, $options: "i" };

    // Build sort object
    const sort = {};
    sort[sortBy] = parseInt(order);

    // Execute query with pagination
    const events = await Event.find(filter)
      .sort(sort)
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Event.countDocuments(filter);

    res.json({
      success: true,
      count: events.length,
      total,
      events,
    });
  } catch (error) {
    console.error("Error fetching events:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch events",
      error: error.message,
    });
  }
}

/**
 * Search events by keyword
 */
async function searchEvents(req, res) {
  try {
    const { keyword, severity, eventType, country } = req.query;

    const filter = {};
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }
    if (severity) filter.severity = severity;
    if (eventType) filter.eventType = eventType;
    if (country) filter.country = { $regex: country, $options: "i" };

    const events = await Event.find(filter).sort({ riskScore: -1 });

    res.json({
      success: true,
      count: events.length,
      events,
    });
  } catch (error) {
    console.error("Error searching events:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to search events",
      error: error.message,
    });
  }
}

/**
 * Get analytics data for charts
 */
async function getAnalytics(req, res) {
  try {
    // Severity distribution
    const severityStats = await Event.aggregate([
      {
        $group: {
          _id: "$severity",
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Event type distribution
    const eventTypeStats = await Event.aggregate([
      {
        $group: {
          _id: "$eventType",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // Risk score distribution
    const riskDistribution = await Event.aggregate([
      {
        $group: {
          _id: {
            $cond: [{ $gte: ["$riskScore", 70] }, "Critical", 
              { $cond: [{ $gte: ["$riskScore", 40] }, "High", "Low"] }
            ],
          },
          count: { $sum: 1 },
        },
      },
    ]);

    // Top countries by event count
    const topCountries = await Event.aggregate([
      {
        $group: {
          _id: "$country",
          count: { $sum: 1 },
          avgRiskScore: { $avg: "$riskScore" },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    // Severity counts summary
    const severityCounts = {
      High: 0,
      Medium: 0,
      Low: 0,
    };

    severityStats.forEach((stat) => {
      severityCounts[stat._id] = stat.count;
    });

    res.json({
      success: true,
      analytics: {
        severityStats,
        eventTypeStats,
        riskDistribution,
        topCountries,
        severityCounts,
        totalEvents: await Event.countDocuments(),
      },
    });
  } catch (error) {
    console.error("Error fetching analytics:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch analytics",
      error: error.message,
    });
  }
}

/**
 * Get a single event by ID
 */
async function getEventById(req, res) {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.json({
      success: true,
      event,
    });
  } catch (error) {
    console.error("Error fetching event:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch event",
      error: error.message,
    });
  }
}

/**
 * Create a new event
 */
async function createEvent(req, res) {
  try {
    const { title, description, country, region, date, severity, riskScore, eventType, riskLevel } = req.body;

    const event = new Event({
      title,
      description,
      country,
      region,
      date,
      severity,
      riskScore,
      eventType,
      riskLevel,
    });

    await event.save();

    res.status(201).json({
      success: true,
      event,
    });
  } catch (error) {
    console.error("Error creating event:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to create event",
      error: error.message,
    });
  }
}

/**
 * Update an event
 */
async function updateEvent(req, res) {
  try {
    const { id } = req.params;
    const updates = req.body;

    const event = await Event.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.json({
      success: true,
      event,
    });
  } catch (error) {
    console.error("Error updating event:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update event",
      error: error.message,
    });
  }
}

/**
 * Delete an event
 */
async function deleteEvent(req, res) {
  try {
    const { id } = req.params;

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting event:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to delete event",
      error: error.message,
    });
  }
}

module.exports = {
  getAllEvents,
  searchEvents,
  getAnalytics,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
