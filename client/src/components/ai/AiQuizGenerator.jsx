import { useState } from "react";
import { Sparkles } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import Input from "../common/Input";
import Select from "../common/Select";
import {
  TOPIC_OPTIONS_NO_ALL,
  DIFFICULTY_OPTIONS_NO_ALL,
} from "../../constants/quiz";
import useAi from "../../hooks/useAi";

const COUNT_OPTIONS = [
  { value: "5",  label: "5 questions"  },
  { value: "10", label: "10 questions" },
  { value: "15", label: "15 questions" },
];

const AiQuizGenerator = ({ onGenerated }) => {
  const { loading, createAiQuiz } = useAi();
  const [form, setForm] = useState({
    topic:      "",
    difficulty: "intermediate",
    count:      "10",
  });

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleGenerate = () => {
    if (!form.topic.trim()) return;
    createAiQuiz(
      { ...form, count: Number(form.count) },
      onGenerated
    );
  };

  return (
    <Card>
      <div style={styles.header}>
        <div style={styles.iconWrap}>
          <Sparkles size={18} color="var(--warning)" />
        </div>
        <div>
          <h3 style={styles.title}>AI Quiz Generator</h3>
          <p style={styles.subtitle}>
            Enter any topic and get instant MCQ questions
          </p>
        </div>
      </div>

      <div style={styles.form}>
        <Input
          label="Topic"
          name="topic"
          placeholder="e.g. React Hooks, Binary Trees, REST APIs..."
          value={form.topic}
          onChange={handleChange}
        />
        <div style={styles.row}>
          <Select
            label="Difficulty"
            name="difficulty"
            value={form.difficulty}
            onChange={handleChange}
            options={DIFFICULTY_OPTIONS_NO_ALL}
          />
          <Select
            label="Questions"
            name="count"
            value={form.count}
            onChange={handleChange}
            options={COUNT_OPTIONS}
          />
        </div>
        <Button
          onClick={handleGenerate}
          disabled={loading || !form.topic.trim()}
          fullWidth
        >
          <Sparkles size={15} />
          {loading ? "Generating quiz..." : "Generate Quiz with AI"}
        </Button>
      </div>

      {loading && (
        <div style={styles.loadingHint}>
          <p style={styles.loadingText}>
            AI is crafting your questions — this takes 10-20 seconds...
          </p>
        </div>
      )}
    </Card>
  );
};

const styles = {
  header: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    marginBottom: "20px",
  },
  iconWrap: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: "var(--warning-light)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  title: {
    fontSize: "15px",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: "0 0 2px",
  },
  subtitle: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  },
  loadingHint: {
    marginTop: "14px",
    padding: "12px",
    background: "var(--bg-tertiary)",
    borderRadius: "8px",
    borderLeft: "3px solid var(--warning)",
  },
  loadingText: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    margin: 0,
  },
};

export default AiQuizGenerator;