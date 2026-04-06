require("dotenv").config(); // load env variables

const express = require("express");
const connectDB = require("./src/config/db");
const testRoutes = require("./src/routes/testRoutes");
const authRoutes = require("./src/routes/authRoutes");
const recordRoutes = require("./src/routes/recordRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");

const app = express();

//  Connect Database
connectDB();

//  Middleware
app.use(express.json()); // parse JSON

//  Routes


app.use("/api/auth", authRoutes);



app.use("/api/dashboard", dashboardRoutes);

app.use("/api/records", recordRoutes);

app.use("/api/test", testRoutes);

//  Test Route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// ❌ Handle Unknown Routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

//  Global Error Handler (optional but good practice)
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