import { useState } from "react";
import {
  getAllRoadmaps,
  getRoadmapByTopic,
  markNodeComplete,
} from "../api/roadmapApi";
import toast from "react-hot-toast";

const useRoadmap = () => {
  const [roadmaps, setRoadmaps]   = useState([]);
  const [roadmap,  setRoadmap]    = useState(null);
  const [loading,  setLoading]    = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await getAllRoadmaps();
      setRoadmaps(res.data.data.roadmaps);
    } catch {
      toast.error("Failed to load roadmaps");
    } finally {
      setLoading(false);
    }
  };

  const fetchByTopic = async (topic) => {
    setLoading(true);
    try {
      const res = await getRoadmapByTopic(topic);
      setRoadmap(res.data.data.roadmap);
    } catch {
      toast.error("Roadmap not found for this topic");
      setRoadmap(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleNode = async (roadmapId, nodeId) => {
    try {
      const res = await markNodeComplete(roadmapId, nodeId);
      setRoadmap(res.data.data.roadmap);
      toast.success("Progress updated!");
    } catch {
      toast.error("Failed to update progress");
    }
  };

  return { roadmaps, roadmap, loading, fetchAll, fetchByTopic, toggleNode };
};

export default useRoadmap;