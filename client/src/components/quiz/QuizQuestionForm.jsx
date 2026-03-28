import { Trash2 } from "lucide-react";
import Card from "../common/Card";
import Input from "../common/Input";

const QuizQuestionForm = ({ question, index, canRemove, onChange, onRemove }) => {
  const update = (field, value) => onChange({ ...question, [field]: value });

  const updateOption = (oIndex, value) => {
    const options = [...question.options];
    options[oIndex] = value;
    onChange({ ...question, options });
  };

  return (
    <Card>
      <div style={styles.header}>
        <p style={styles.label}>Question {index + 1}</p>
        {canRemove && (
          <button style={styles.removeBtn} onClick={onRemove}>
            <Trash2 size={14} />
            Remove
          </button>
        )}
      </div>

      <div style={styles.body}>
        <Input
          label="Question text"
          placeholder="Write your question here..."
          value={question.question}
          onChange={(e) => update("question", e.target.value)}
        />

        <div>
          <p style={styles.optionsLabel}>
            Options — click circle to mark correct answer
          </p>
          <div style={styles.optionsList}>
            {question.options.map((opt, oIndex) => (
              <div key={oIndex} style={styles.optionRow}>
                <button
                  style={{
                    ...styles.correctDot,
                    background: question.correctAnswer === oIndex
                      ? "var(--success)" : "var(--bg-tertiary)",
                    borderColor: question.correctAnswer === oIndex
                      ? "var(--success)" : "var(--border)",
                  }}
                  onClick={() => update("correctAnswer", oIndex)}
                />
                <input
                  style={styles.optionInput}
                  placeholder={`Option ${oIndex + 1}`}
                  value={opt}
                  onChange={(e) => updateOption(oIndex, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        <Input
          label="Explanation (optional)"
          placeholder="Why is the correct answer right?"
          value={question.explanation}
          onChange={(e) => update("explanation", e.target.value)}
        />
      </div>
    </Card>
  );
};

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
  label: { fontSize: "14px", fontWeight: "600", color: "var(--text-primary)", margin: 0 },
  removeBtn: { display: "flex", alignItems: "center", gap: "4px", background: "var(--danger-light)", color: "var(--danger)", border: "none", borderRadius: "6px", padding: "5px 10px", fontSize: "13px", cursor: "pointer", fontWeight: "500" },
  body: { display: "flex", flexDirection: "column", gap: "16px" },
  optionsLabel: { fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500", margin: "0 0 10px" },
  optionsList: { display: "flex", flexDirection: "column", gap: "8px" },
  optionRow: { display: "flex", alignItems: "center", gap: "10px" },
  correctDot: { width: "20px", height: "20px", borderRadius: "50%", border: "2px solid", cursor: "pointer", flexShrink: 0, transition: "all 0.15s" },
  optionInput: { flex: 1, padding: "10px 14px", border: "1.5px solid var(--border)", borderRadius: "8px", fontSize: "14px", background: "var(--bg-primary)", color: "var(--text-primary)", outline: "none" },
};

export default QuizQuestionForm;