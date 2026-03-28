import { useState } from "react";
import { getAllQuizzes } from "../api/quizApi";
import toast from "react-hot-toast";

const useQuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchQuizzes = async (params = {}) => {
    setLoading(true);
    try {
      const res = await getAllQuizzes(params);
      setQuizzes(res.data.data.quizzes);
    } catch {
      toast.error("Failed to fetch quizzes");
    } finally {
      setLoading(false);
    }
  };

  return { quizzes, loading, fetchQuizzes };
};

export default useQuizList;