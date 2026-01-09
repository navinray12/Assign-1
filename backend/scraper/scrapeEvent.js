const axios = require("axios");
const cheerio = require("cheerio");

const scrapeEvents = async () => {
  try {
    const url =
      "https://www.eventbrite.com.au/d/australia--sydney/all-events/";
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const $ = cheerio.load(data);
    const events = [];

    $("a[data-event-id]").each((i, el) => {
      const title = $(el).find("h3").text().trim();
      const link = $(el).attr("href");

      if (title && link) {
        events.push({
          title,
          date: "Check website",
          location: "Sydney, Australia",
          link,
          source: "Eventbrite"
        });
      }
    });

    console.log("SCRAPED EVENTS COUNT:", events.length);
    return events;
  } catch (err) {
    console.error("SCRAPER ERROR:", err.message);
    return [];
  }
};

module.exports = scrapeEvents;
