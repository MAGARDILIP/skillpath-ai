import { CheckCircle, XCircle, Circle } from "lucide-react";

const QuizQuestion = ({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onSelect,
  showResult = false,
}) => {
  const getOptionStyle = (index) => {
    const base = styles.option;
    if (!showResult) {
      return {
        ...base,
        ...(selectedAnswer === index ? styles.optionSelected : {}),
      };
    }
    if (index === question.correctAnswer) return { ...base, ...styles.optionCorrect };
    if (selectedAnswer === index) return { ...base, ...styles.optionWrong };
    return { ...base, ...styles.optionDim };
  };

  const getOptionIcon = (index) => {
    if (!showResult) return <Circle size={16} color="var(--text-muted)" />;
    if (index === question.correctAnswer)
      return <CheckCircle size={16} color="var(--success)" />;
    if (selectedAnswer === index)
      return <XCircle size={16} color="var(--danger)" />;
    return <Circle size={16} color="var(--text-muted)" />;
  };

  return (
    <div style={styles.wrapper}>
      <p style={styles.counter}>
        Question {questionIndex + 1} of {totalQuestions}
      </p>
      <h3 style={styles.question}>{question.question}</h3>

      <div style={styles.options}>
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => !showResult && onSelect(index)}
            style={getOptionStyle(index)}
          >
            {getOptionIcon(index)}
            <span>{option}</span>
          </button>
        ))}
      </div>

      {showResult && question.explanation && (
        <div style={styles.explanation}>
          <p style={styles.explanationLabel}>Explanation</p>
          <p style={styles.explanationText}>{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  wrapper: { display: "flex", flexDirection: "column", gap: "16px" },
  counter: {
    fontSize: "13px",
    color: "var(--text-muted)",
    fontWeight: "500",
    margin: 0,
  },
  question: {
    fontSize: "18px",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: 0,
    lineHeight: 1.5,
  },
  options: { display: "flex", flexDirection: "column", gap: "10px" },
  option: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px 16px",
    border: "1.5px solid var(--border)",
    borderRadius: "10px",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    fontSize: "14px",
    fontWeight: "400",
    cursor: "pointer",
    textAlign: "left",
    width: "100%",
    transition: "all 0.15s",
  },
  optionSelected: {
    borderColor: "var(--accent)",
    background: "var(--accent-light)",
    color: "var(--accent)",
    fontWeight: "500",
  },
  optionCorrect: {
    borderColor: "var(--success)",
    background: "var(--success-light)",
    color: "var(--success)",
    fontWeight: "500",
  },
  optionWrong: {
    borderColor: "var(--danger)",
    background: "var(--danger-light)",
    color: "var(--danger)",
    fontWeight: "500",
  },
  optionDim: { opacity: 0.5 },
  explanation: {
    padding: "14px",
    background: "var(--bg-tertiary)",
    borderRadius: "8px",
    borderLeft: "3px solid var(--accent)",
  },
  explanationLabel: {
    fontSize: "12px",
    fontWeight: "600",
    color: "var(--accent)",
    margin: "0 0 4px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  explanationText: {
    fontSize: "14px",
    color: "var(--text-primary)",
    margin: 0,
    lineHeight: 1.6,
  },
};

export default QuizQuestion;