const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

// only logged-in users
router.get("/protected", protect, (req, res) => {
  res.json({
    message: "You accessed protected route",
    user: req.user,
  });
});

// only admin
router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({
    message: "Admin access granted",
  });
});

module.exports = router;