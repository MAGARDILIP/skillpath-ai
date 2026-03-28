import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import Navbar from "../components/common/Navbar";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import QuizQuestion from "../components/quiz/QuizQuestion";
import QuizProgress from "../components/quiz/QuizProgress";
import QuizResult from "../components/quiz/QuizResult";
import useQuizAttempt from "../hooks/useQuizAttempt";
import { capitalize, getDiffVariant } from "../utils/helpers";

const QuizAttempt = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quiz: currentQuiz, result, loading, fetchQuiz, submitAttempt } = useQuizAttempt();

  const [current, setCurrent]   = useState(0);
  const [answers, setAnswers]   = useState([]);
  const [startTime]             = useState(Date.now());
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    fetchQuiz(id);
  }, [id]);

  useEffect(() => {
    if (currentQuiz) {
      setAnswers(new Array(currentQuiz.questions.length).fill(null));
    }
  }, [currentQuiz]);

  const handleSelect = useCallback((optionIndex) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[current] = optionIndex;
      return updated;
    });
  }, [current]);

  const handleSubmitQuiz = async () => {
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    await submitAttempt(id, answers, timeTaken);
  };

  const answered = answers.filter((a) => a !== null).length;
  const isLast   = currentQuiz && current === currentQuiz.questions.length - 1;
  const question = currentQuiz?.questions[current];

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }}>
        <Navbar />
        <div style={styles.center}>
          <p style={{ color: "var(--text-muted)" }}>Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (!currentQuiz) return null;

  if (result) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }}>
        <Navbar />
        <div style={styles.container}>
          {showReview ? (
            <Card>
              <h2 style={styles.reviewTitle}>Review Answers</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                {currentQuiz.questions.map((q, i) => (
                  <QuizQuestion
                    key={i}
                    question={{ ...q, correctAnswer: result.results[i].correctAnswer, explanation: result.results[i].explanation }}
                    questionIndex={i}
                    totalQuestions={currentQuiz.questions.length}
                    selectedAnswer={result.results[i].selectedAnswer}
                    showResult
                  />
                ))}
              </div>
            </Card>
          ) : (
            <>
              <QuizResult result={result} quizId={id} />
              <div style={styles.center}>
                <Button variant="ghost" onClick={() => setShowReview(true)}>
                  Review all answers
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }}>
      <Navbar />
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <button style={styles.backBtn} onClick={() => navigate("/quizzes")}>
            <ArrowLeft size={16} />
            Back
          </button>
          <div style={styles.headerRight}>
            <Badge variant={getDiffVariant(currentQuiz.difficulty)}>
              {capitalize(currentQuiz.difficulty)}
            </Badge>
            <Badge variant="accent">{capitalize(currentQuiz.topic)}</Badge>
          </div>
        </div>

        <h1 style={styles.quizTitle}>{currentQuiz.title}</h1>

        {/* Progress bar */}
        <QuizProgress
          current={current}
          total={currentQuiz.questions.length}
          answered={answered}
        />

        {/* Question card */}
        <Card>
          <QuizQuestion
            question={question}
            questionIndex={current}
            totalQuestions={currentQuiz.questions.length}
            selectedAnswer={answers[current]}
            onSelect={handleSelect}
          />
        </Card>

        {/* Navigation */}
        <div style={styles.nav}>
          <Button
            variant="secondary"
            onClick={() => setCurrent((p) => p - 1)}
            disabled={current === 0}
          >
            <ArrowLeft size={15} />
            Previous
          </Button>

          <span style={styles.pageLabel}>
            {current + 1} / {currentQuiz.questions.length}
          </span>

          {isLast ? (
            <Button onClick={handleSubmitQuiz} disabled={answered < currentQuiz.questions.length}>
              <Send size={15} />
              Submit Quiz
            </Button>
          ) : (
            <Button onClick={() => setCurrent((p) => p + 1)}>
              Next
              <ArrowRight size={15} />
            </Button>
          )}
        </div>

        {/* Question dots */}
        <div style={styles.dots}>
          {currentQuiz.questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                ...styles.dot,
                background: answers[i] !== null
                  ? "var(--accent)"
                  : i === current
                  ? "var(--border)"
                  : "var(--bg-tertiary)",
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: "760px", margin: "0 auto", padding: "32px 24px", display: "flex", flexDirection: "column", gap: "20px" },
  center: { display: "flex", justifyContent: "center", alignItems: "center", height: "60vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  headerRight: { display: "flex", gap: "8px" },
  backBtn: {
    display: "flex", alignItems: "center", gap: "6px",
    background: "none", border: "none", cursor: "pointer",
    color: "var(--text-secondary)", fontSize: "14px", fontWeight: "500",
  },
  quizTitle: { fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 },
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  pageLabel: { fontSize: "14px", color: "var(--text-muted)", fontWeight: "500" },
  dots: { display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" },
  dot: { width: "10px", height: "10px", borderRadius: "50%", border: "none", cursor: "pointer", transition: "background 0.2s" },
  reviewTitle: { fontSize: "18px", fontWeight: "600", color: "var(--text-primary)", marginTop: 0, marginBottom: "24px" },
};

export default QuizAttempt;