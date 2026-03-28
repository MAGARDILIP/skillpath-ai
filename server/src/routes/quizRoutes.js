const express = require("express");
const router = express.Router();
const {
  createQuiz,
  getAllQuizzes,
  getMyQuizzes,
  getQuizById,
  submitQuiz,
} = require("../controllers/quizController");
const { protect } = require("../middlewares/authMiddleware");

router.use(protect);

router.post("/create", createQuiz);
router.get("/all", getAllQuizzes);
router.get("/my", getMyQuizzes);
router.get("/:id", getQuizById);
router.post("/:id/submit", submitQuiz);

module.exports = router;