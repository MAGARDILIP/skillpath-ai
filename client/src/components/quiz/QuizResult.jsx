import { useNavigate } from "react-router-dom";
import { Trophy, RotateCcw, LayoutDashboard } from "lucide-react";
import Card from "../common/Card";
import Badge from "../common/Badge";
import Button from "../common/Button";
import { getScoreVariant, getScoreLabel } from "../../utils/helpers";

const QuizResult = ({ result, quizId }) => {
  const navigate = useNavigate();
  const { score, totalQuestions, percentage } = result;

  return (
    <div style={styles.wrapper}>
      <Card style={styles.scoreCard}>
        <div style={styles.iconWrap}>
          <Trophy size={32} color="var(--warning)" />
        </div>
        <h2 style={styles.label}>Quiz Complete!</h2>
        <p style={styles.percentage}>{percentage}%</p>
        <p style={styles.score}>
          {score} / {totalQuestions} correct
        </p>
        <Badge variant={getScoreVariant(percentage)}>
          {getScoreLabel(percentage)}
        </Badge>
      </Card>

      <div style={styles.actions}>
        <Button
          variant="secondary"
          onClick={() => navigate(`/quizzes/${quizId}`)}
        >
          <RotateCcw size={15} />
          Retry Quiz
        </Button>
        <Button onClick={() => navigate("/dashboard")}>
          <LayoutDashboard size={15} />
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "24px",
    padding: "20px 0",
  },
  scoreCard: {
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    padding: "36px",
    maxWidth: "320px",
    width: "100%",
  },
  iconWrap: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "var(--warning-light)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: "20px",
    fontWeight: "700",
    color: "var(--text-primary)",
    margin: 0,
  },
  percentage: {
    fontSize: "48px",
    fontWeight: "700",
    color: "var(--accent)",
    margin: 0,
    lineHeight: 1,
  },
  score: {
    fontSize: "15px",
    color: "var(--text-secondary)",
    margin: 0,
  },
  actions: { display: "flex", gap: "12px" },
};

export default QuizResult;