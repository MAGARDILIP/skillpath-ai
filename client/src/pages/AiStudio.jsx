import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import Navbar            from "../components/common/Navbar";
import AiQuizGenerator   from "../components/ai/AiQuizGenerator";
import AiRoadmapGenerator from "../components/ai/AiRoadmapGenerator";
import { pageWrapper, container } from "../styles/layout";
import { pageHeading, pageSubtext } from "../styles/typography";

const AiStudio = () => {
  const navigate = useNavigate();

  const handleQuizGenerated = (quiz) => {
    navigate(`/quizzes/${quiz._id}`);
  };

  const handleRoadmapGenerated = (roadmap) => {
    navigate(`/roadmap?topic=${roadmap.topic}`);
  };

  return (
    <div style={pageWrapper}>
      <Navbar />
      <div style={container}>

        <div style={styles.hero}>
          <div style={styles.heroIcon}>
            <Sparkles size={28} color="var(--warning)" />
          </div>
          <div>
            <h1 style={pageHeading}>AI Studio</h1>
            <p style={pageSubtext}>
              Generate quizzes and roadmaps instantly using AI
            </p>
          </div>
        </div>

        <div style={styles.grid}>
          <AiQuizGenerator   onGenerated={handleQuizGenerated}   />
          <AiRoadmapGenerator onGenerated={handleRoadmapGenerated} />
        </div>

        <div style={styles.infoBox}>
          <p style={styles.infoTitle}>How it works</p>
          <div style={styles.infoGrid}>
            <InfoStep number="01" text="Enter any topic you want to learn" />
            <InfoStep number="02" text="AI generates questions or a roadmap in seconds" />
            <InfoStep number="03" text="Quiz gets saved — attempt it immediately" />
            <InfoStep number="04" text="Results update your dashboard analytics" />
          </div>
        </div>

      </div>
    </div>
  );
};

const InfoStep = ({ number, text }) => (
  <div style={styles.infoStep}>
    <span style={styles.infoNumber}>{number}</span>
    <p style={styles.infoText}>{text}</p>
  </div>
);

const styles = {
  hero: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },
  heroIcon: {
    width: "56px",
    height: "56px",
    borderRadius: "14px",
    background: "var(--warning-light)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  infoBox: {
    padding: "24px",
    background: "var(--bg-primary)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
  },
  infoTitle: {
    fontSize: "14px",
    fontWeight: "600",
    color: "var(--text-secondary)",
    margin: "0 0 16px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
  },
  infoStep: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  infoNumber: {
    fontSize: "24px",
    fontWeight: "800",
    color: "var(--accent-light)",
    lineHeight: 1,
  },
  infoText: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    margin: 0,
    lineHeight: 1.5,
  },
};

export default AiStudio;