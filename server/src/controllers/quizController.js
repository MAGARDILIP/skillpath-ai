const Quiz = require("../models/Quiz");
const Progress = require("../models/Progress");
const { ApiResponse, ApiError } = require("../utils/apiResponse");

// @route   POST /api/quiz/create
const createQuiz = async (req, res, next) => {
  try {
    const { title, topic, difficulty, questions } = req.body;

    if (!title || !topic || !questions || questions.length === 0) {
      throw new ApiError(400, "Title, topic and questions are required");
    }

    if (questions.length < 2) {
      throw new ApiError(400, "Quiz must have at least 2 questions");
    }

    const quiz = await Quiz.create({
      title,
      topic,
      difficulty: difficulty || "beginner",
      questions,
      createdBy: req.user._id,
    });

    return res.status(201).json(
      new ApiResponse(201, { quiz }, "Quiz created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/quiz/all
const getAllQuizzes = async (req, res, next) => {
  try {
    const { topic, difficulty, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (topic) filter.topic = topic.toLowerCase();
    if (difficulty) filter.difficulty = difficulty;

    const skip = (page - 1) * limit;

    const quizzes = await Quiz.find(filter)
      .select("-questions.correctAnswer -questions.explanation")
      .populate("createdBy", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Quiz.countDocuments(filter);

    return res.status(200).json(
      new ApiResponse(200, {
        quizzes,
        pagination: {
          total,
          page: Number(page),
          pages: Math.ceil(total / limit),
        },
      }, "Quizzes fetched successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/quiz/:id
const getQuizById = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .select("-questions.correctAnswer -questions.explanation")
      .populate("createdBy", "name");

    if (!quiz) {
      throw new ApiError(404, "Quiz not found");
    }

    return res.status(200).json(
      new ApiResponse(200, { quiz }, "Quiz fetched successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route   POST /api/quiz/:id/submit
const submitQuiz = async (req, res, next) => {
  try {
    const { answers, timeTaken } = req.body;

    if (!answers || !Array.isArray(answers)) {
      throw new ApiError(400, "Answers array is required");
    }

    // Fetch quiz WITH correct answers this time
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) throw new ApiError(404, "Quiz not found");

    // Calculate score
    let score = 0;
    const results = quiz.questions.map((q, index) => {
      const isCorrect = answers[index] === q.correctAnswer;
      if (isCorrect) score++;
      return {
        question: q.question,
        selectedAnswer: answers[index],
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        isCorrect,
      };
    });

    const percentage = Math.round((score / quiz.questions.length) * 100);

    // Update or create progress document
    let progress = await Progress.findOne({ user: req.user._id });

    if (!progress) {
      progress = new Progress({ user: req.user._id });
    }

    // Add to attempts
    progress.attempts.push({
      quiz: quiz._id,
      topic: quiz.topic,
      score,
      totalQuestions: quiz.questions.length,
      percentage,
      timeTaken: timeTaken || 0,
    });

    // Update topic stats
    const existingTopic = progress.topicStats.find(
      (t) => t.topic === quiz.topic
    );

    if (existingTopic) {
      existingTopic.totalAttempts += 1;
      existingTopic.totalScore += percentage;
      existingTopic.averagePercentage = Math.round(
        existingTopic.totalScore / existingTopic.totalAttempts
      );
      existingTopic.lastAttempted = new Date();
    } else {
      progress.topicStats.push({
        topic: quiz.topic,
        totalAttempts: 1,
        totalScore: percentage,
        averagePercentage: percentage,
        lastAttempted: new Date(),
      });
    }

    // Update activity log for heatmap
    const today = new Date().toISOString().split("T")[0];
    const existingLog = progress.activityLog.find((l) => l.date === today);
    if (existingLog) {
      existingLog.count += 1;
    } else {
      progress.activityLog.push({ date: today, count: 1 });
    }

    await progress.save();

    // Update user total stats
    await req.user.updateOne({
      $inc: { totalQuizzes: 1, totalScore: percentage },
    });

    return res.status(200).json(
      new ApiResponse(200, {
        score,
        totalQuestions: quiz.questions.length,
        percentage,
        results,
      }, "Quiz submitted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/quiz/my
const getMyQuizzes = async (req, res, next) => {
  try {
    const quizzes = await Quiz.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 });

    return res.status(200).json(
      new ApiResponse(200, { quizzes }, "Your quizzes fetched")
    );
  } catch (error) {
    next(error);
  }
};

module.exports = { createQuiz, getAllQuizzes, getQuizById, submitQuiz, getMyQuizzes };