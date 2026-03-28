import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Trash2, ArrowLeft } from "lucide-react";
import Navbar from "../components/common/Navbar";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import QuizQuestionForm from "../components/quiz/QuizQuestionForm";
import { createQuiz } from "../api/quizApi";
import {
  TOPIC_OPTIONS_NO_ALL,
  DIFFICULTY_OPTIONS_NO_ALL,
} from "../constants/quiz";
import { pageWrapper, containerNarrow, backButton } from "../styles/layout";
import { pageHeading } from "../styles/typography";
import toast from "react-hot-toast";

const blankQuestion = () => ({
  question: "",
  options: ["", "", "", ""],
  correctAnswer: 0,
  explanation: "",
});

const CreateQuiz = () => {
  const navigate  = useNavigate();
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState({
    title: "", topic: "dsa", difficulty: "beginner",
  });
  const [questions, setQuestions] = useState([blankQuestion()]);

  const handleMetaChange = (e) =>
    setMeta((p) => ({ ...p, [e.target.name]: e.target.value }));

  const updateQuestion = (index, updated) =>
    setQuestions((prev) => {
      const next = [...prev];
      next[index] = updated;
      return next;
    });

  const addQuestion    = () => setQuestions((p) => [...p, blankQuestion()]);
  const removeQuestion = (i) => setQuestions((p) => p.filter((_, idx) => idx !== i));

  const handleSubmit = async () => {
    if (!meta.title.trim()) return toast.error("Quiz title is required");
    if (questions.some((q) => !q.question.trim()))
      return toast.error("All questions must have text");
    if (questions.some((q) => q.options.some((o) => !o.trim())))
      return toast.error("All options must be filled");

    setLoading(true);
    try {
      await createQuiz({ ...meta, questions });
      toast.success("Quiz created!");
      navigate("/quizzes");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageWrapper}>
      <Navbar />
      <div style={containerNarrow}>

        <div style={styles.header}>
          <button style={backButton} onClick={() => navigate("/quizzes")}>
            <ArrowLeft size={16} /> Back to Quizzes
          </button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating..." : "Publish Quiz"}
          </Button>
        </div>

        <h1 style={pageHeading}>Create a Quiz</h1>

        <Card>
          <p style={styles.sectionLabel}>Quiz details</p>
          <div style={styles.metaGrid}>
            <Input
              label="Quiz title"
              name="title"
              placeholder="e.g. React Hooks Deep Dive"
              value={meta.title}
              onChange={handleMetaChange}
            />
            <Select
              label="Topic"
              name="topic"
              value={meta.topic}
              onChange={handleMetaChange}
              options={TOPIC_OPTIONS_NO_ALL}
            />
            <Select
              label="Difficulty"
              name="difficulty"
              value={meta.difficulty}
              onChange={handleMetaChange}
              options={DIFFICULTY_OPTIONS_NO_ALL}
            />
          </div>
        </Card>

        {questions.map((q, i) => (
          <QuizQuestionForm
            key={i}
            question={q}
            index={i}
            canRemove={questions.length > 1}
            onChange={(updated) => updateQuestion(i, updated)}
            onRemove={() => removeQuestion(i)}
          />
        ))}

        <button style={styles.addBtn} onClick={addQuestion}>
          <PlusCircle size={18} color="var(--accent)" />
          Add Question
        </button>

      </div>
    </div>
  );
};

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  sectionLabel: { fontSize: "13px", fontWeight: "600", color: "var(--text-secondary)", margin: "0 0 14px", textTransform: "uppercase", letterSpacing: "0.5px" },
  metaGrid: { display: "flex", flexDirection: "column", gap: "14px" },
  addBtn: { display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "14px", border: "2px dashed var(--border)", borderRadius: "12px", background: "transparent", cursor: "pointer", fontSize: "14px", fontWeight: "600", color: "var(--accent)" },
};

export default CreateQuiz;