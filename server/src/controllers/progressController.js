const Progress = require("../models/Progress");
const { ApiResponse, ApiError } = require("../utils/apiResponse");

// @route   GET /api/progress/me
const getMyProgress = async (req, res, next) => {
  try {
    const progress = await Progress.findOne({ user: req.user._id })
      .populate("attempts.quiz", "title topic difficulty");

    if (!progress) {
      return res.status(200).json(
        new ApiResponse(200, {
          attempts: [],
          topicStats: [],
          activityLog: [],
        }, "No progress yet")
      );
    }

    return res.status(200).json(
      new ApiResponse(200, progress, "Progress fetched successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/progress/heatmap
const getHeatmap = async (req, res, next) => {
  try {
    const progress = await Progress.findOne({ user: req.user._id })
      .select("activityLog");

    return res.status(200).json(
      new ApiResponse(200, {
        activityLog: progress?.activityLog || [],
      }, "Heatmap data fetched")
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/progress/weak-areas
const getWeakAreas = async (req, res, next) => {
  try {
    const progress = await Progress.findOne({ user: req.user._id })
      .select("topicStats");

    if (!progress) {
      return res.status(200).json(
        new ApiResponse(200, { weakAreas: [] }, "No data yet")
      );
    }

    // Topics where average is below 60% are weak areas
    const weakAreas = progress.topicStats
      .filter((t) => t.averagePercentage < 60)
      .sort((a, b) => a.averagePercentage - b.averagePercentage);

    return res.status(200).json(
      new ApiResponse(200, { weakAreas }, "Weak areas fetched")
    );
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyProgress, getHeatmap, getWeakAreas };