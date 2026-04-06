require("dotenv").config(); // load env variables

const express = require("express");
const connectDB = require("./src/config/db");

const app = express();

// 🔗 Connect Database
connectDB();

// 🧩 Middleware
app.use(express.json()); // parse JSON

// 🛣️ Routes
const authRoutes = require("./src/routes/authRoutes");

app.use("/api/auth", authRoutes);

// 🧪 Test Route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// ❌ Handle Unknown Routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ⚠️ Global Error Handler (optional but good practice)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong",
    error: err.message,
  });
});

// 🚀 Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});