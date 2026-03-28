const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema({
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
  topic: { type: String, required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  percentage: { type: Number, required: true },
  timeTaken: { type: Number, default: 0 }, // in seconds
  attemptedAt: { type: Date, default: Date.now },
});

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    attempts: [attemptSchema],
    topicStats: [
      {
        topic: { type: String, required: true },
        totalAttempts: { type: Number, default: 0 },
        totalScore: { type: Number, default: 0 },
        averagePercentage: { type: Number, default: 0 },
        lastAttempted: { type: Date, default: null },
      },
    ],
    activityLog: [
      {
        date: { type: String, required: true }, // "YYYY-MM-DD"
        count: { type: Number, default: 1 },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Progress", progressSchema);