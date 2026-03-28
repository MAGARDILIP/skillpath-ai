import axiosInstance from "./axiosInstance";

export const getAllRoadmaps    = ()            => axiosInstance.get("/roadmap/all");
export const getRoadmapByTopic = (topic)      => axiosInstance.get(`/roadmap/topic/${topic}`);
export const createRoadmap    = (data)        => axiosInstance.post("/roadmap/create", data);
export const markNodeComplete = (id, nodeId)  => axiosInstance.patch(`/roadmap/${id}/node/${nodeId}/complete`);