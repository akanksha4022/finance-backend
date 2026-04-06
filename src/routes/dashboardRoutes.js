const express = require("express");
const router = express.Router();

const {
  getSummary,
  getCategorySummary,
  getMonthlyTrends
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");

router.get("/summary", protect, getSummary);
router.get("/category", protect, getCategorySummary);
router.get("/trends", protect, getMonthlyTrends);

module.exports = router;