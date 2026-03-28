import axiosInstance from "./axiosInstance";

export const generateAiQuiz    = (data) => axiosInstance.post("/ai/generate-quiz", data);
export const generateAiRoadmap = (data) => axiosInstance.post("/ai/generate-roadmap", data);