const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createContent,
  getAllContent,
  getContentByPage,
  updateContent,
  deleteContent,
} = require("../controllers/contentController");

router.post("/", protect, createContent);
router.get("/", getAllContent);
router.get("/:page", getContentByPage);
router.put("/:id", protect, updateContent);
router.delete("/:id", protect, deleteContent);

module.exports = router;