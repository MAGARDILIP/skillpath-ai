import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import Select from "../components/common/Select";
import useQuiz from "../hooks/useQuiz";
import { BookOpen, PlusCircle, Search } from "lucide-react";

const TOPIC_OPTIONS = [
  { value: "all",            label: "All Topics"     },
  { value: "dsa",            label: "DSA"             },
  { value: "react",          label: "React"           },
  { value: "nodejs",         label: "Node.js"         },
  { value: "system design",  label: "System Design"   },
  { value: "javascript",     label: "JavaScript"      },
];

const DIFFICULTY_OPTIONS = [
  { value: "all",          label: "All Levels"    },
  { value: "beginner",     label: "Beginner"      },
  { value: "intermediate", label: "Intermediate"  },
  { value: "advanced",     label: "Advanced"      },
];

const diffVariant = {
  beginner:     "success",
  intermediate: "warning",
  advanced:     "danger",
};

const Quizzes = () => {
  const navigate = useNavigate();
  const { quizzes, loading, fetchQuizzes } = useQuiz();
  const [topic, setTopic]           = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  useEffect(() => {
    const params = {};
    if (topic !== "all")      params.topic      = topic;
    if (difficulty !== "all") params.difficulty = difficulty;
    fetchQuizzes(params);
  }, [topic, difficulty]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }}>
      <Navbar />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.heading}>Quiz Library</h1>
            <p style={styles.subtext}>Practice with topic-specific quizzes</p>
          </div>
          <Button onClick={() => navigate("/quizzes/create")}>
            + Create Quiz
          </Button>
        </div>

        {/* Filters */}
        <Card style={{ padding: "20px 24px", marginBottom: "24px" }}>
          <div style={styles.filters}>
            <Select
              label="Topic"
              name="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              options={TOPIC_OPTIONS}
            />
            <Select
              label="Difficulty"
              name="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              options={DIFFICULTY_OPTIONS}
            />
          </div>
        </Card>

        {/* Content */}
        {loading ? (
          <div style={styles.center}>
            <p style={{ color: "var(--text-muted)" }}>Loading quizzes...</p>
          </div>
        ) : quizzes.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={{
            width: "56px", height: "56px",
            borderRadius: "14px",
            background: "var(--bg-tertiary)",
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: "4px",
          }}>
            <Search size={24} color="var(--text-muted)" />
          </div>
          <p style={styles.emptyTitle}>No quizzes found</p>
          <p style={styles.emptyText}>Be the first to create one!</p>
          <Button onClick={() => navigate("/quizzes/create")}>
            <PlusCircle size={15} />
            Create Quiz
          </Button>
        </div>
        ) : (
          <div style={styles.grid}>
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz._id}
                quiz={quiz}
                onStart={() => navigate(`/quizzes/${quiz._id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const QuizCard = ({ quiz, onStart }) => (
  <Card style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "20px" }}>
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      <Badge variant={diffVariant[quiz.difficulty] || "default"}>
        {quiz.difficulty}
      </Badge>
      <Badge variant="accent">{quiz.topic}</Badge>
      {quiz.isAiGenerated && <Badge variant="warning">AI Generated</Badge>}
    </div>

    <h3 style={{ fontSize: "15px", fontWeight: "600", color: "var(--text-primary)", margin: 0 }}>
      {quiz.title}
    </h3>

    <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: 0 }}>
      {quiz.totalQuestions} questions · by {quiz.createdBy?.name}
    </p>

    <div style={{ marginTop: "auto", paddingTop: "4px" }}>
      <Button onClick={onStart} size="sm" fullWidth>
        Start Quiz →
      </Button>
    </div>
  </Card>
);

const styles = {
  container: { maxWidth: "1100px", margin: "0 auto", padding: "32px 24px" },
  header: {
    display: "flex", justifyContent: "space-between",
    alignItems: "flex-start", marginBottom: "24px",
  },
  heading: { fontSize: "24px", fontWeight: "700", color: "var(--text-primary)", margin: "0 0 4px" },
  subtext: { color: "var(--text-secondary)", fontSize: "14px" },
  filters: { display: "flex", gap: "20px", flexWrap: "wrap" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" },
  center: { textAlign: "center", padding: "60px 0" },
  emptyState: { textAlign: "center", padding: "60px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" },
  emptyIcon: { fontSize: "40px" },
  emptyTitle: { fontSize: "18px", fontWeight: "600", color: "var(--text-primary)" },
  emptyText: { color: "var(--text-muted)", fontSize: "14px" },
};

export default Quizzes;