import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Search } from "lucide-react";
import Navbar from "../components/common/Navbar";
import Button from "../components/common/Button";
import QuizCard from "../components/quiz/QuizCard";
import QuizFilters from "../components/quiz/QuizFilters";
import useQuizList from "../hooks/useQuizList";
import { pageWrapper, container, pageHeader } from "../styles/layout";
import { pageHeading, pageSubtext } from "../styles/typography";

const Quizzes = () => {
  const navigate = useNavigate();
  const { quizzes, loading, fetchQuizzes } = useQuizList();
  const [topic, setTopic]           = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  useEffect(() => {
    const params = {};
    if (topic !== "all")      params.topic      = topic;
    if (difficulty !== "all") params.difficulty = difficulty;
    fetchQuizzes(params);
  }, [topic, difficulty]);

  return (
    <div style={pageWrapper}>
      <Navbar />
      <div style={container}>

        <div style={pageHeader}>
          <div>
            <h1 style={pageHeading}>Quiz Library</h1>
            <p style={pageSubtext}>Practice with topic-specific quizzes</p>
          </div>
          <Button onClick={() => navigate("/quizzes/create")}>
            <PlusCircle size={15} /> Create Quiz
          </Button>
        </div>

        <QuizFilters
          topic={topic}
          difficulty={difficulty}
          onTopicChange={setTopic}
          onDifficultyChange={setDifficulty}
        />

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading quizzes...</p>
        ) : quizzes.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>
              <Search size={24} color="var(--text-muted)" />
            </div>
            <p style={{ fontSize: "18px", fontWeight: "600", color: "var(--text-primary)", margin: 0 }}>
              No quizzes found
            </p>
            <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0 }}>
              Be the first to create one!
            </p>
            <Button onClick={() => navigate("/quizzes/create")}>
              <PlusCircle size={15} /> Create Quiz
            </Button>
          </div>
        ) : (
          <div style={styles.grid}>
            {quizzes.map((quiz) => (
              <QuizCard key={quiz._id} quiz={quiz} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" },
  emptyState: { display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", padding: "60px 0", textAlign: "center" },
  emptyIcon: { width: "56px", height: "56px", borderRadius: "14px", background: "var(--bg-tertiary)", display: "flex", alignItems: "center", justifyContent: "center" },
};

export default Quizzes;