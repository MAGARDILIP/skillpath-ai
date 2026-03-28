import { useState, useEffect } from "react";
import { getAllQuizzes, getQuizById, submitQuiz } from "../api/quizApi";
import toast from "react-hot-toast";

const useQuiz = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchQuizzes = async (params = {}) => {
    setLoading(true);
    try {
      const res = await getAllQuizzes(params);
      setQuizzes(res.data.data.quizzes);
    } catch (err) {
      toast.error("Failed to fetch quizzes");
    } finally {
      setLoading(false);
    }
  };

  const fetchQuizById = async (id) => {
    setLoading(true);
    try {
      const res = await getQuizById(id);
      setCurrentQuiz(res.data.data.quiz);
    } catch (err) {
      toast.error("Failed to fetch quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (id, answers, timeTaken) => {
    setLoading(true);
    try {
      const res = await submitQuiz(id, { answers, timeTaken });
      setResult(res.data.data);
      toast.success("Quiz submitted!");
      return res.data.data;
    } catch (err) {
      toast.error("Failed to submit quiz");
    } finally {
      setLoading(false);
    }
  };

  return {
    quizzes,
    currentQuiz,
    result,
    loading,
    fetchQuizzes,
    fetchQuizById,
    handleSubmit,
    setResult,
  };
};

export default useQuiz;