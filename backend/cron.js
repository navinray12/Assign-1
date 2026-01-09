const cron = require("node-cron");
const scrapeEvents = require("./scraper/scrapeEvent");
const Event = require("./models/Event");

const startCron = () => {
  cron.schedule("0 */6 * * *", async () => {
    console.log("Scraping events...");
    const events = await scrapeEvents();
    await Event.deleteMany({});
    await Event.insertMany(events);
    console.log("Events updated");
  });
};

module.exports = startCron;
