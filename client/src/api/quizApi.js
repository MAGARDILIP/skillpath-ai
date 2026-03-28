import axiosInstance from "./axiosInstance";

export const createQuiz   = (data)   => axiosInstance.post("/quiz/create", data);
export const getAllQuizzes = (params) => axiosInstance.get("/quiz/all", { params });
export const getMyQuizzes = ()       => axiosInstance.get("/quiz/my");
export const getQuizById  = (id)     => axiosInstance.get(`/quiz/${id}`);
export const submitQuiz   = (id, data) => axiosInstance.post(`/quiz/${id}/submit`, data);