require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const startCron = require("./cron");
const scrapeEvents = require("./scraper/scrapeEvent");
const Event = require("./models/Event");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

const loadInitialEvents = async () => {
  try {
    const events = await scrapeEvents();
    if (events && events.length > 0) {
      await Event.deleteMany({});
      await Event.insertMany(events);
      console.log(`Events loaded: ${events.length}`);
    } else {
      console.log("No events scraped");
    }
  } catch (err) {
    console.log(err.message);
  }
};

loadInitialEvents();

app.use("/api", require("./routes/eventRoutes"));

app.get("/", (req, res) => {
  res.send("API running");
});

startCron();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
