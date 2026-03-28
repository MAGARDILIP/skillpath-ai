import { useState } from "react";
import { getQuizById, submitQuiz } from "../api/quizApi";
import toast from "react-hot-toast";

const useQuizAttempt = () => {
  const [quiz, setQuiz]     = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchQuiz = async (id) => {
    setLoading(true);
    try {
      const res = await getQuizById(id);
      setQuiz(res.data.data.quiz);
    } catch {
      toast.error("Failed to load quiz");
    } finally {
      setLoading(false);
    }
  };

  const submitAttempt = async (id, answers, timeTaken) => {
    setLoading(true);
    try {
      const res = await submitQuiz(id, { answers, timeTaken });
      setResult(res.data.data);
      toast.success("Quiz submitted!");
      return res.data.data;
    } catch {
      toast.error("Failed to submit quiz");
    } finally {
      setLoading(false);
    }
  };

  return { quiz, result, loading, fetchQuiz, submitAttempt };
};

export default useQuizAttempt;
