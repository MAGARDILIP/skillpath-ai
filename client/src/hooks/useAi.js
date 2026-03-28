import { useState } from "react";
import { generateAiQuiz, generateAiRoadmap } from "../api/aiApi";
import toast from "react-hot-toast";

const useAi = () => {
  const [loading, setLoading] = useState(false);

  const createAiQuiz = async (payload, onSuccess) => {
    setLoading(true);
    try {
      const res = await generateAiQuiz(payload);
      toast.success("AI quiz generated!");
      onSuccess && onSuccess(res.data.data.quiz);
    } catch (err) {
      toast.error(err.response?.data?.message || "AI generation failed");
    } finally {
      setLoading(false);
    }
  };

  const createAiRoadmap = async (payload, onSuccess) => {
    setLoading(true);
    try {
      const res = await generateAiRoadmap(payload);
      toast.success("AI roadmap generated!");
      onSuccess && onSuccess(res.data.data.roadmap);
    } catch (err) {
      toast.error(err.response?.data?.message || "AI generation failed");
    } finally {
      setLoading(false);
    }
  };

  return { loading, createAiQuiz, createAiRoadmap };
};

export default useAi;