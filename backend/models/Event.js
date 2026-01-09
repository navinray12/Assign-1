const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  title: String,
  date: String,
  location: String,
  link: String,
  source: String,
});

module.exports = mongoose.model("Event", EventSchema);
