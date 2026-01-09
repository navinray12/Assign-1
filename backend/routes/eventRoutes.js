const express = require("express");
const Event = require("../models/Event");
const Subscriber = require("../models/Subscriber");

const router = express.Router();

router.get("/events", async (req, res) => {
  const events = await Event.find({});
  res.json(events);
});

router.post("/subscribe", async (req, res) => {
  const { email, link } = req.body;
  await Subscriber.create({ email, eventLink: link });
  res.json({ redirect: link });
});

module.exports = router;
