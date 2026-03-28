const mongoose = require("mongoose");
const Roadmap  = require("../models/Roadmap");
const User     = require("../models/User");
require("dotenv").config();

const buildRoadmap = (userId) => ({
  topic: "dsa",
  title: "Data Structures & Algorithms",
  description: "Complete roadmap to master DSA for interviews",
  createdBy: userId,
  nodes: [
    {
      id: "arrays",
      title: "Arrays & Strings",
      description: "Foundation of all DSA problems",
      order: 1,
      status: "available",
      estimatedHours: 8,
      resources: [
        { title: "Arrays in JS", url: "https://javascript.info/array", type: "article" },
        { title: "Array problems", url: "https://leetcode.com/tag/array", type: "practice" },
      ],
    },
    {
      id: "hashing",
      title: "Hashing & Maps",
      description: "HashMap patterns for O(1) lookups",
      order: 2,
      status: "available",
      estimatedHours: 6,
      resources: [
        { title: "Hash Tables explained", url: "https://www.youtube.com/watch?v=KyUTuwz_b7Q", type: "video" },
        { title: "HashMap problems", url: "https://leetcode.com/tag/hash-table", type: "practice" },
      ],
    },
    {
      id: "linked-lists",
      title: "Linked Lists",
      description: "Pointers, reversal, fast-slow technique",
      order: 3,
      status: "available",
      estimatedHours: 8,
      resources: [
        { title: "Linked List crash course", url: "https://www.youtube.com/watch?v=Hj_rA0dhr2I", type: "video" },
        { title: "Linked List problems", url: "https://leetcode.com/tag/linked-list", type: "practice" },
      ],
    },
    {
      id: "stacks-queues",
      title: "Stacks & Queues",
      description: "Monotonic stacks, BFS queues",
      order: 4,
      status: "available",
      estimatedHours: 6,
      resources: [
        { title: "Stack & Queue guide", url: "https://www.geeksforgeeks.org/stack-data-structure", type: "article" },
        { title: "Stack problems", url: "https://leetcode.com/tag/stack", type: "practice" },
      ],
    },
    {
      id: "trees",
      title: "Trees & BST",
      description: "DFS, BFS, tree traversals",
      order: 5,
      status: "available",
      estimatedHours: 10,
      resources: [
        { title: "Binary Trees full course", url: "https://www.youtube.com/watch?v=fAAZixBzIAI", type: "video" },
        { title: "Tree problems", url: "https://leetcode.com/tag/tree", type: "practice" },
      ],
    },
    {
      id: "graphs",
      title: "Graphs",
      description: "BFS, DFS, Dijkstra, topological sort",
      order: 6,
      status: "available",
      estimatedHours: 12,
      resources: [
        { title: "Graph algorithms", url: "https://www.youtube.com/watch?v=tWVWeAqZ0WU", type: "video" },
        { title: "Graph problems", url: "https://leetcode.com/tag/graph", type: "practice" },
      ],
    },
    {
      id: "dp",
      title: "Dynamic Programming",
      description: "Memoization, tabulation, classic patterns",
      order: 7,
      status: "available",
      estimatedHours: 16,
      resources: [
        { title: "DP patterns", url: "https://leetcode.com/discuss/general-discussion/458695", type: "article" },
        { title: "DP problems", url: "https://leetcode.com/tag/dynamic-programming", type: "practice" },
      ],
    },
  ],
});

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // grab first user from DB — that's you
  const user = await User.findOne();
  if (!user) {
    console.error("No user found. Please register first, then run this seed.");
    await mongoose.disconnect();
    return;
  }

  const existing = await Roadmap.findOne({ topic: "dsa" });
  if (existing) {
    console.log("DSA roadmap already exists, skipping.");
    await mongoose.disconnect();
    return;
  }

  await Roadmap.create(buildRoadmap(user._id));
  console.log(`DSA roadmap seeded! (createdBy: ${user.name})`);
  await mongoose.disconnect();
};

seed().catch(console.error);