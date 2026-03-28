const aiService  = require("../services/aiService");
const Quiz       = require("../models/Quiz");
const Roadmap    = require("../models/Roadmap");
const { ApiResponse, ApiError } = require("../utils/apiResponse");

// @route POST /api/ai/generate-quiz
const generateAiQuiz = async (req, res, next) => {
  try {
    const { topic, difficulty = "intermediate", count = 10 } = req.body;

    if (!topic) throw new ApiError(400, "Topic is required");
    if (count > 15) throw new ApiError(400, "Maximum 15 questions allowed");

    const questions = await aiService.generateQuizQuestions(
      topic,
      difficulty,
      count
    );

    // Auto-save the generated quiz
    const quiz = await Quiz.create({
      title:       `AI Quiz — ${topic} (${difficulty})`,
      topic:       topic.toLowerCase(),
      difficulty,
      questions,
      createdBy:   req.user._id,
      isAiGenerated: true,
    });

    return res.status(201).json(
      new ApiResponse(201, { quiz }, "AI quiz generated successfully")
    );
  } catch (error) {
    if (error.name === "SyntaxError") {
      return next(new ApiError(500, "AI returned invalid response. Please try again."));
    }
    next(error);
  }
};

// @route POST /api/ai/generate-roadmap
const generateAiRoadmap = async (req, res, next) => {
  try {
    const { topic } = req.body;
    if (!topic) throw new ApiError(400, "Topic is required");

    const existing = await Roadmap.findOne({ topic: topic.toLowerCase() });
    if (existing) {
      return res.status(200).json(
        new ApiResponse(200, { roadmap: existing }, "Roadmap already exists")
      );
    }

    const generated = await aiService.generateRoadmap(topic);

    const roadmap = await Roadmap.create({
      topic:         topic.toLowerCase(),
      title:         generated.title,
      description:   generated.description,
      nodes:         generated.nodes,
      createdBy:     req.user._id,
      isAiGenerated: true,
    });

    return res.status(201).json(
      new ApiResponse(201, { roadmap }, "AI roadmap generated successfully")
    );
  } catch (error) {
    if (error.name === "SyntaxError") {
      return next(new ApiError(500, "AI returned invalid response. Please try again."));
    }
    next(error);
  }
};

module.exports = { generateAiQuiz, generateAiRoadmap };