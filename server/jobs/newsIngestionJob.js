const cron = require("node-cron");
const { fetchLatestNews } = require("../services/newsService");

/**
 * Start the background news fetching job
 * Runs every hour by default (configurable via NEWS_FETCH_INTERVAL)
 */
function startNewsIngestionJob() {
  // Run every 15 minutes: "*/15 * * * *" means every 15 minutes
  const schedule = "*/15 * * * *";

  console.log("⏰ Starting news ingestion scheduler...");
  console.log(`📅 News will be fetched every 15 minutes (${schedule})`);
  console.log(`📝 Note: If NewsAPI fails, app will continue with existing data\n`);

  // Create and start the cron job
  const job = cron.schedule(schedule, async () => {
    console.log("\n🚀 News ingestion job started...");
    try {
      const newEvents = await fetchLatestNews();
      if (newEvents.length > 0) {
        console.log(`✅ Ingestion complete: ${newEvents.length} new events added\n`);
      } else {
        console.log(`ℹ️  No new events added (API may have failed or no new news)\n`);
      }
    } catch (error) {
      console.error(`⚠️  Ingestion encountered an error: ${error.message}`);
      console.error(`   Continuing with existing data.\n`);
    }
  });

  // Optional: run once immediately on startup
  console.log("🔄 Running initial news fetch...");
  fetchLatestNews()
    .then((results) => {
      if (results.length > 0) {
        console.log(`✅ Initial fetch: ${results.length} events loaded\n`);
      } else {
        console.log(`ℹ️  Initial fetch: No new events or API unavailable\n`);
      }
    })
    .catch((error) => {
      console.error(`⚠️  Initial fetch failed: ${error.message}`);
      console.error(`   App will continue - use existing database data\n`);
    });

  return job;
}

module.exports = {
  startNewsIngestionJob,
};
