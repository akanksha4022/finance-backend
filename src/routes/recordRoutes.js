const express = require("express");
const router = express.Router();

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/recordController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createRecord);
router.get("/", protect, getRecords);
router.patch("/:id", protect, updateRecord);
router.delete("/:id", protect, deleteRecord);

module.exports = router;