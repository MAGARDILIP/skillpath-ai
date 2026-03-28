const express = require("express");
const router  = express.Router();
const { generateAiQuiz, generateAiRoadmap } = require("../controllers/aiController");
const { protect } = require("../middlewares/authMiddleware");

router.use(protect);

router.post("/generate-quiz",    generateAiQuiz);
router.post("/generate-roadmap", generateAiRoadmap);

module.exports = router;