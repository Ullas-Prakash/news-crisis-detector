const axios = require("axios");
const crypto = require("crypto");
const Event = require("../models/Event");
const { scoreEvent } = require("./riskScoring");

async function fetchLatestNews() {
  try {
    console.log("🔍 Fetching latest crisis events from GDELT...");

    const response = await axios.get(
  "https://api.gdeltproject.org/api/v2/doc/doc",
  {
    params: {
      query: "earthquake OR flood OR protest OR war OR disaster",
      mode: "ArtList",
      format: "json",
      maxrecords: 50,
    },
    headers: {
      "User-Agent": "Crisis-Monitor-App",
    },
    timeout: 60000,
  }
);

    const events = response.data.articles || [];
    console.log("📊 GDELT raw response count:", events.length);

    const newEvents = [];

    for (let article of events) {
      if (!article.title) continue;

      // Deduplication key
      const dedupeKey = `${article.title}-${article.seendate}`;
      const titleDateHash = crypto
        .createHash("md5")
        .update(dedupeKey)
        .digest("hex");

      const exists = await Event.findOne({ titleDateHash });
      if (exists) continue;

      const titleLower = article.title.toLowerCase();

      let eventType = "other";

      if (/earthquake|tsunami|volcano/.test(titleLower)) {
        eventType = "earthquake";
      } else if (/flood|inundation/.test(titleLower)) {
        eventType = "flood";
      } else if (/wildfire|fire/.test(titleLower)) {
        eventType = "fire";
      } else if (/epidemic|virus|disease|pandemic|covid/.test(titleLower)) {
        eventType = "epidemic";
      } else if (/strike|protest|riot|demonstration/.test(titleLower)) {
        eventType = "strike";
      } else if (/storm|hurricane|cyclone|typhoon|tornado/.test(titleLower)) {
        eventType = "weather";
      } else if (/factory|industrial|explosion|accident/.test(titleLower)) {
        eventType = "industrial";
      } else if (/election|government|coup|political|parliament/.test(titleLower)) {
        eventType = "political";
      }

      const tone = article.tone ? parseFloat(article.tone) : 0;

      const rawEvent = {
        eventType,
        tone,
      };

      const scored = scoreEvent(rawEvent);

      const newEvent = new Event({
        title: article.title,
        description: article.title,
        country: article.sourcecountry || "Unknown",
        region: article.sourcecountry || "Global",
        date: article.seendate ? new Date(article.seendate) : new Date(),
        severity: scored.severity,
        riskScore: scored.riskScore,
        riskLevel: scored.riskLevel,
        eventType,
        tone,
        source: "GDELT",
        newsUrl: article.url || null,
        imageUrl: article.image || null,
        titleDateHash,
      });

      await newEvent.save();
      newEvents.push(newEvent);
    }

    console.log(`✅ Added ${newEvents.length} new events from GDELT`);
    return newEvents;
  } catch (error) {
    console.error("❌ GDELT Fetch Error:", error.message);
    return [];
  }
}

module.exports = {
  fetchLatestNews,
};