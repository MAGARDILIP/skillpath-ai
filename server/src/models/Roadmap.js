const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  url: { type: String, required: true },
  type: {
    type: String,
    enum: ["video", "article", "documentation", "practice"],
    default: "article",
  },
});

const topicNodeSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  order: { type: Number, required: true },
  status: {
    type: String,
    enum: ["locked", "available", "completed"],
    default: "available",
  },
  resources: [resourceSchema],
  estimatedHours: { type: Number, default: 1 },
});

const roadmapSchema = new mongoose.Schema(
  {
    topic: { type: String, required: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    nodes: [topicNodeSchema],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isAiGenerated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Roadmap", roadmapSchema);