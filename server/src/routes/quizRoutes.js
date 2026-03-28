const express = require("express");
const router = express.Router();
const {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  submitQuiz,
} = require("../controllers/quizController");
const { protect } = require("../middlewares/authMiddleware");

router.use(protect); // all quiz routes require login

router.post("/create", createQuiz);
router.get("/all", getAllQuizzes);
router.get("/:id", getQuizById);
router.post("/:id/submit", submitQuiz);

module.exports = router;