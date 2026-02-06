const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const records = require("./records.json");

// Consent-based access
app.get("/records", (req, res) => {
  const consent = req.query.consent;
  if (consent !== "true") {
    return res.json({ message: "Access denied. Consent required." });
  }
  res.json(records);
});

// Emergency access
app.post("/emergency", (req, res) => {
  res.json({
    message: "Emergency access granted for 10 minutes"
  });
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
