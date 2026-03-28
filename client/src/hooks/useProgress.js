import { useState, useEffect } from "react";
import { getMyProgress, getWeakAreas } from "../api/progressApi";

const useProgress = () => {
  const [progress, setProgress] = useState(null);
  const [weakAreas, setWeakAreas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [progressRes, weakRes] = await Promise.all([
          getMyProgress(),
          getWeakAreas(),
        ]);
        setProgress(progressRes.data.data);
        setWeakAreas(weakRes.data.data.weakAreas);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return { progress, weakAreas, loading };
};

export default useProgress;