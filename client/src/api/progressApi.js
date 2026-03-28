import axiosInstance from "./axiosInstance";

export const getMyProgress = () =>
  axiosInstance.get("/progress/me");

export const getHeatmap = () =>
  axiosInstance.get("/progress/heatmap");

export const getWeakAreas = () =>
  axiosInstance.get("/progress/weak-areas");