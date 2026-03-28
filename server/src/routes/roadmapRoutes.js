const express = require("express");
const router  = express.Router();
const {
  getRoadmapByTopic,
  getAllRoadmaps,
  createRoadmap,
  markNodeComplete,
} = require("../controllers/roadmapController");
const { protect } = require("../middlewares/authMiddleware");

router.use(protect);

router.get("/all",            getAllRoadmaps);
router.get("/topic/:topic",   getRoadmapByTopic);
router.post("/create",        createRoadmap);
router.patch("/:id/node/:nodeId/complete", markNodeComplete);

module.exports = router;