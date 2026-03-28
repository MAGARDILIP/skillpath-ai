const express = require("express");
const router = express.Router();
const {
  getMyProgress,
  getHeatmap,
  getWeakAreas,
} = require("../controllers/progressController");
const { protect } = require("../middlewares/authMiddleware");

router.use(protect);

router.get("/me", getMyProgress);
router.get("/heatmap", getHeatmap);
router.get("/weak-areas", getWeakAreas);

module.exports = router;