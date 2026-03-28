const Roadmap = require("../models/Roadmap");
const { ApiResponse, ApiError } = require("../utils/apiResponse");

// @route GET /api/roadmap/topic/:topic
const getRoadmapByTopic = async (req, res, next) => {
  try {
    const topic = req.params.topic.toLowerCase();
    const roadmap = await Roadmap.findOne({ topic })
      .populate("createdBy", "name");

    if (!roadmap) throw new ApiError(404, "Roadmap not found for this topic");

    return res.status(200).json(
      new ApiResponse(200, { roadmap }, "Roadmap fetched successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route GET /api/roadmap/all
const getAllRoadmaps = async (req, res, next) => {
  try {
    const roadmaps = await Roadmap.find()
      .select("topic title description nodes createdAt")
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json(
      new ApiResponse(200, { roadmaps }, "Roadmaps fetched successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route POST /api/roadmap/create
const createRoadmap = async (req, res, next) => {
  try {
    const { topic, title, description, nodes } = req.body;

    if (!topic || !title || !nodes || nodes.length === 0) {
      throw new ApiError(400, "Topic, title and nodes are required");
    }

    const existing = await Roadmap.findOne({ topic: topic.toLowerCase() });
    if (existing) throw new ApiError(409, "Roadmap for this topic already exists");

    const roadmap = await Roadmap.create({
      topic: topic.toLowerCase(),
      title,
      description,
      nodes,
      createdBy: req.user._id,
    });

    return res.status(201).json(
      new ApiResponse(201, { roadmap }, "Roadmap created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/roadmap/:id/node/:nodeId/complete
const markNodeComplete = async (req, res, next) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    if (!roadmap) throw new ApiError(404, "Roadmap not found");

    const node = roadmap.nodes.id(req.params.nodeId);
    if (!node) throw new ApiError(404, "Node not found");

    node.status = node.status === "completed" ? "available" : "completed";
    await roadmap.save();

    return res.status(200).json(
      new ApiResponse(200, { roadmap }, "Node status updated")
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRoadmapByTopic,
  getAllRoadmaps,
  createRoadmap,
  markNodeComplete,
};