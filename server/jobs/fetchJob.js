import cron from "node-cron";
import { fetchAllSources } from "../services/rssService.js";

export function startFetchJob() {
  cron.schedule(
    "*/15 * * * *",
    async () => {
      console.log(`\n[${new Date().toISOString()}] Scheduled fetch starting`);
      try {
        await fetchAllSources();
      } catch (err) {
        console.error("Fetch job failed:", err);
      }
    },
    {
      noOverlap: true,
      timezone: "Europe/Athens",
    },
  );

  console.log("Fetch job scheduled (every 15 min)");

  fetchAllSources().catch((err) => console.error("Initial fetch failed:", err));
}
