const mongoose = require("mongoose");
const Event = require("./models/Event");

/**
 * Sample crisis events for initial database seeding
 */
const SAMPLE_EVENTS = [
  {
    title: "Major Earthquake Strikes Pacific Region",
    description:
      "A 7.2 magnitude earthquake has been recorded in the Pacific region causing significant damage to infrastructure.",
    country: "New Zealand",
    region: "South Island",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    severity: "High",
    riskScore: 85,
    riskLevel: "HIGH",
    eventType: "earthquake",
    tone: -45.2,
    source: "GDELT",
    newsUrl: "https://example.com/news/earthquake-1",
    imageUrl: null,
  },
  {
    title: "Severe Flooding in Southeast Asia",
    description:
      "Heavy monsoon rains have caused widespread flooding in several Southeast Asian countries, affecting thousands of residents.",
    country: "Thailand",
    region: "Central Thailand",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    severity: "High",
    riskScore: 78,
    riskLevel: "HIGH",
    eventType: "flood",
    tone: -52.3,
    source: "GDELT",
    newsUrl: "https://example.com/news/flooding-2",
    imageUrl: null,
  },
  {
    title: "Wildfires Spread Across California",
    description:
      "Multiple wildfires continue to spread rapidly across California, threatening homes and forcing evacuations.",
    country: "United States",
    region: "California",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    severity: "High",
    riskScore: 82,
    riskLevel: "HIGH",
    eventType: "fire",
    tone: -58.7,
    source: "GDELT",
    newsUrl: "https://example.com/news/wildfire-3",
    imageUrl: null,
  },
  {
    title: "Mass Protest Movement Escalates",
    description:
      "Large-scale demonstrations have begun in major cities, with thousands of people participating in organized protests.",
    country: "France",
    region: "Paris",
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    severity: "Medium",
    riskScore: 65,
    riskLevel: "MEDIUM",
    eventType: "strike",
    tone: -35.1,
    source: "GDELT",
    newsUrl: "https://example.com/news/protest-4",
    imageUrl: null,
  },
  {
    title: "Hurricane Forms in Atlantic Basin",
    description:
      "A category 3 hurricane has formed in the Atlantic and is expected to impact the Caribbean and southeastern United States.",
    country: "United States",
    region: "Atlantic",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    severity: "High",
    riskScore: 88,
    riskLevel: "HIGH",
    eventType: "weather",
    tone: -61.2,
    source: "GDELT",
    newsUrl: "https://example.com/news/hurricane-5",
    imageUrl: null,
  },
  {
    title: "Industrial Accident at Chemical Plant",
    description:
      "An explosion has occurred at a major chemical manufacturing facility, causing injuries and environmental concerns.",
    country: "Germany",
    region: "North Rhine-Westphalia",
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    severity: "High",
    riskScore: 76,
    riskLevel: "HIGH",
    eventType: "industrial",
    tone: -54.3,
    source: "GDELT",
    newsUrl: "https://example.com/news/industrial-6",
    imageUrl: null,
  },
  {
    title: "Political Crisis Unfolds in Eastern Europe",
    description:
      "Escalating political tensions and government instability in the region have raised international concerns.",
    country: "Ukraine",
    region: "Eastern Region",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    severity: "High",
    riskScore: 79,
    riskLevel: "HIGH",
    eventType: "political",
    tone: -48.5,
    source: "GDELT",
    newsUrl: "https://example.com/news/political-7",
    imageUrl: null,
  },
  {
    title: "Disease Outbreak Reported in West Africa",
    description:
      "Health authorities have reported a disease outbreak in several West African countries with confirmed cases spreading.",
    country: "Guinea",
    region: "West Africa",
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    severity: "Medium",
    riskScore: 72,
    riskLevel: "HIGH",
    eventType: "epidemic",
    tone: -56.8,
    source: "GDELT",
    newsUrl: "https://example.com/news/disease-8",
    imageUrl: null,
  },
  {
    title: "Severe Winter Storm Warning Issued",
    description:
      "A major winter storm system is moving toward populated areas with heavy snow and blizzard conditions expected.",
    country: "Canada",
    region: "Alberta",
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    severity: "Medium",
    riskScore: 58,
    riskLevel: "MEDIUM",
    eventType: "weather",
    tone: -42.1,
    source: "GDELT",
    newsUrl: "https://example.com/news/storm-9",
    imageUrl: null,
  },
  {
    title: "Regional Conflict Escalates with New Developments",
    description:
      "Ongoing tensions in the region have intensified with reports of military movements and diplomatic negotiations.",
    country: "Middle East Region",
    region: "Eastern Middle East",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    severity: "High",
    riskScore: 81,
    riskLevel: "HIGH",
    eventType: "political",
    tone: -59.4,
    source: "GDELT",
    newsUrl: "https://example.com/news/conflict-10",
    imageUrl: null,
  },
];

/**
 * Seed the database with sample events
 */
async function seedDatabase() {
  try {
    // Check if events already exist
    const eventCount = await Event.countDocuments();
    if (eventCount > 0) {
      console.log(
        `📊 Database already has ${eventCount} events. Skipping seed.`
      );
      return;
    }

    console.log("🌱 Seeding database with sample events...");

    // Create hash for each event to prevent duplicates
    const eventsWithHash = SAMPLE_EVENTS.map((event) => {
      const crypto = require("crypto");
      const dedupeKey = `${event.title}-${event.date}`;
      const titleDateHash = crypto
        .createHash("md5")
        .update(dedupeKey)
        .digest("hex");
      return { ...event, titleDateHash };
    });

    // Insert all sample events
    const inserted = await Event.insertMany(eventsWithHash);
    console.log(`✅ Successfully seeded ${inserted.length} sample events`);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
  }
}

module.exports = {
  seedDatabase,
  SAMPLE_EVENTS,
};
