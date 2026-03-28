import { Code2, Layers, Server, GitBranch, FileCode } from "lucide-react";
import { ROADMAP_TOPICS } from "../../constants/roadmap";

const ICON_MAP = { Code2, Layers, Server, GitBranch, FileCode };

const RoadmapTopicSelector = ({ selected, onSelect }) => (
  <div style={styles.grid}>
    {ROADMAP_TOPICS.map((t) => {
      const Icon = ICON_MAP[t.icon];
      const isActive = selected === t.value;
      return (
        <button
          key={t.value}
          onClick={() => onSelect(t.value)}
          style={{
            ...styles.card,
            borderColor:  isActive ? "var(--accent)"       : "var(--border)",
            background:   isActive ? "var(--accent-light)" : "var(--bg-primary)",
            color:        isActive ? "var(--accent)"       : "var(--text-secondary)",
          }}
        >
          <Icon size={20} />
          <span style={styles.label}>{t.label}</span>
        </button>
      );
    })}
  </div>
);

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
    gap: "12px",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    padding: "16px 12px",
    border: "1.5px solid",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.15s",
    fontFamily: "inherit",
  },
  label: { fontSize: "13px", fontWeight: "600" },
};

export default RoadmapTopicSelector;