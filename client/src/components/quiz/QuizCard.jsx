import { useNavigate } from "react-router-dom";
import { Clock, HelpCircle, User } from "lucide-react";
import Card from "../common/Card";
import Badge from "../common/Badge";
import Button from "../common/Button";
import { capitalize, getDiffVariant } from "../../utils/helpers";

const QuizCard = ({ quiz }) => {
  const navigate = useNavigate();

  return (
    <Card style={styles.card}>
      <div style={styles.badges}>
        <Badge variant={getDiffVariant(quiz.difficulty)}>
          {capitalize(quiz.difficulty)}
        </Badge>
        <Badge variant="accent">{capitalize(quiz.topic)}</Badge>
        {quiz.isAiGenerated && <Badge variant="warning">AI</Badge>}
      </div>

      <h3 style={styles.title}>{quiz.title}</h3>

      <div style={styles.meta}>
        <span style={styles.metaItem}>
          <HelpCircle size={13} color="var(--text-muted)" />
          {quiz.totalQuestions} questions
        </span>
        <span style={styles.metaItem}>
          <User size={13} color="var(--text-muted)" />
          {quiz.createdBy?.name}
        </span>
        <span style={styles.metaItem}>
          <Clock size={13} color="var(--text-muted)" />
          ~{quiz.totalQuestions * 1.5} mins
        </span>
      </div>

      <Button
        size="sm"
        fullWidth
        onClick={() => navigate(`/quizzes/${quiz._id}`)}
      >
        Start Quiz →
      </Button>
    </Card>
  );
};

const styles = {
  card: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: "20px",
  },
  badges: { display: "flex", gap: "6px", flexWrap: "wrap" },
  title: {
    fontSize: "15px",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: 0,
    lineHeight: 1.4,
  },
  meta: { display: "flex", flexDirection: "column", gap: "6px" },
  metaItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    color: "var(--text-secondary)",
  },
};

export default QuizCard;