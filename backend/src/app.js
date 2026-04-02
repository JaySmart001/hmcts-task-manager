const express = require("express");
const cors = require("cors");
const taskRoutes = require("./routes/tasks");

const app = express();

// My middleware
app.use(cors());
app.use(express.json());

// My health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// My routes
app.use("/api/tasks", taskRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// My global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
