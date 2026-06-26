const express = require("express");
const router = express.Router();
const {
  seedProblems,
  getAllProblems,
  getProblemById,
  getStats,
  saveProgress,
  getUserProgress,
  toggleBookmark,
  getUserBookmarks,
} = require("../controllers/problemsController");

router.post("/seed", seedProblems);
router.get("/", getAllProblems);
router.get("/stats", getStats);
router.get("/:id", getProblemById);

router.post("/progress", saveProgress);
router.get("/progress/:userId", getUserProgress);

router.post("/bookmarks/toggle", toggleBookmark);
router.get("/bookmarks/:userId", getUserBookmarks);

module.exports = router;
