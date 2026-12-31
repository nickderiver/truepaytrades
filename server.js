const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
// Serve the frontend from /public
app.use(express.static(path.join(__dirname, "public")));

// Backend API routes
app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "Truepaytrades", timestamp: new Date().toISOString() });
});

app.post("/api/trade-note", (req, res) => {
  const { pair, note } = req.body || {};
  res.json({
    ok: true,
    saved: { pair: pair || "N/A", note: note || "", at: new Date().toISOString() }
  });
});

// Fallback: send index.html for any other GET route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Truepaytrades running on port ${PORT}`);
});
