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
          timespan: "24h",
        },
        headers: {
          "User-Agent": "Crisis-Monitor-App",
        },
        timeout: 60000,
      }
    );

    const articles = response.data.articles || [];
    console.log("📊 GDELT raw response count:", articles.length);

    const newEvents = [];

    for (let article of articles) {
      if (!article.title) continue;

      const dedupeKey = `${article.title}-${article.seendate}`;
      const titleDateHash = crypto
        .createHash("md5")
        .update(dedupeKey)
        .digest("hex");

      const exists = await Event.findOne({ titleDateHash });
      if (exists) continue;

      const tone = article.tone ? parseFloat(article.tone) : 0;

      const rawEvent = {
        eventType: "other",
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
        eventType: "other",
        tone,
        source: "GDELT",
        newsUrl: article.url || null,
        titleDateHash,
      });

      await newEvent.save();
      newEvents.push(newEvent);
    }

    // 🔴 Fallback events if GDELT returns nothing
    if (newEvents.length === 0) {
      console.log("⚠️ No GDELT events found. Inserting fallback demo events...");

      const demoEvents = [
        {
          title: "Major Flood Disrupts Logistics in Southeast Asia",
          country: "Thailand",
          eventType: "flood",
        },
        {
          title: "Port Workers Strike Causes Shipping Delays",
          country: "India",
          eventType: "strike",
        },
        {
          title: "Earthquake Near Pacific Supply Chain Hub",
          country: "Japan",
          eventType: "earthquake",
        },
      ];

      for (let e of demoEvents) {
        const rawEvent = {
          eventType: e.eventType,
          tone: -5,
        };

        const scored = scoreEvent(rawEvent);

        const newEvent = new Event({
          title: e.title,
          description: e.title,
          country: e.country,
          region: e.country,
          date: new Date(),
          severity: scored.severity,
          riskScore: scored.riskScore,
          riskLevel: scored.riskLevel,
          eventType: e.eventType,
          tone: -5,
          source: "Demo",
          titleDateHash: crypto
            .createHash("md5")
            .update(e.title)
            .digest("hex"),
        });

        await newEvent.save();
        newEvents.push(newEvent);
      }
    }

    console.log(`✅ Added ${newEvents.length} events`);
    return newEvents;
  } catch (error) {
    console.error("❌ GDELT Fetch Error:", error.message);
    return [];
  }
}

module.exports = {
  fetchLatestNews,
};
module.exports = {
  fetchLatestNews,
};