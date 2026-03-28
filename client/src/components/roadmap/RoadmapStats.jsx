import { CheckCircle, Clock, BookOpen } from "lucide-react";
import Card from "../common/Card";

const RoadmapStats = ({ roadmap }) => {
  const total     = roadmap.nodes.length;
  const completed = roadmap.nodes.filter((n) => n.status === "completed").length;
  const hours     = roadmap.nodes.reduce((a, n) => a + (n.estimatedHours || 0), 0);
  const percent   = total ? Math.round((completed / total) * 100) : 0;

  return (
    <Card style={styles.card}>
      <div style={styles.row}>
        <StatItem icon={CheckCircle} color="var(--success)" label="Completed" value={`${completed} / ${total}`} />
        <StatItem icon={Clock}       color="var(--accent)"  label="Est. hours" value={`${hours}h`} />
        <StatItem icon={BookOpen}    color="var(--warning)" label="Progress"   value={`${percent}%`} />
        <div style={styles.barWrapper}>
          <p style={styles.barLabel}>Overall progress</p>
          <div style={styles.barBg}>
            <div style={{ ...styles.barFill, width: `${percent}%` }} />
          </div>
        </div>
      </div>
    </Card>
  );
};

const StatItem = ({ icon: Icon, color, label, value }) => (
  <div style={styles.statItem}>
    <Icon size={18} color={color} />
    <div>
      <p style={styles.statValue}>{value}</p>
      <p style={styles.statLabel}>{label}</p>
    </div>
  </div>
);

const styles = {
  card: { padding: "20px 24px" },
  row: { display: "flex", gap: "32px", alignItems: "center", flexWrap: "wrap" },
  statItem: { display: "flex", alignItems: "center", gap: "10px" },
  statValue: { fontSize: "16px", fontWeight: "700", color: "var(--text-primary)", margin: 0 },
  statLabel: { fontSize: "12px", color: "var(--text-muted)", margin: 0 },
  barWrapper: { flex: 1, minWidth: "160px" },
  barLabel: { fontSize: "12px", color: "var(--text-muted)", margin: "0 0 6px" },
  barBg: { height: "8px", background: "var(--bg-tertiary)", borderRadius: "4px" },
  barFill: { height: "8px", background: "var(--success)", borderRadius: "4px", transition: "width 0.4s ease" },
};

export default RoadmapStats;