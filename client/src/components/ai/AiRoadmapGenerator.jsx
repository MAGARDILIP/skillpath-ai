import { useState } from "react";
import { Map, Sparkles } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import Input from "../common/Input";
import useAi from "../../hooks/useAi";

const AiRoadmapGenerator = ({ onGenerated }) => {
  const { loading, createAiRoadmap } = useAi();
  const [topic, setTopic] = useState("");

  const handleGenerate = () => {
    if (!topic.trim()) return;
    createAiRoadmap({ topic }, onGenerated);
  };

  return (
    <Card>
      <div style={styles.header}>
        <div style={styles.iconWrap}>
          <Map size={18} color="var(--accent)" />
        </div>
        <div>
          <h3 style={styles.title}>AI Roadmap Generator</h3>
          <p style={styles.subtitle}>
            Enter any topic and get a full structured learning path
          </p>
        </div>
      </div>

      <div style={styles.form}>
        <Input
          label="Topic"
          name="topic"
          placeholder="e.g. Machine Learning, Docker, TypeScript..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <Button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          fullWidth
        >
          <Sparkles size={15} />
          {loading ? "Generating roadmap..." : "Generate Roadmap with AI"}
        </Button>
      </div>

      {loading && (
        <div style={styles.loadingHint}>
          <p style={styles.loadingText}>
            AI is building your roadmap — this takes 15-25 seconds...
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
    background: "var(--accent-light)",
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
  loadingHint: {
    marginTop: "14px",
    padding: "12px",
    background: "var(--bg-tertiary)",
    borderRadius: "8px",
    borderLeft: "3px solid var(--accent)",
  },
  loadingText: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    margin: 0,
  },
};

export default AiRoadmapGenerator;