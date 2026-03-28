import { Map } from "lucide-react";

const RoadmapEmpty = ({ topic }) => (
  <div style={styles.wrapper}>
    <div style={styles.iconBox}>
      <Map size={28} color="var(--text-muted)" />
    </div>
    <p style={styles.title}>No roadmap found</p>
    <p style={styles.text}>
      No roadmap exists yet for <strong>{topic}</strong>. Check back soon!
    </p>
  </div>
);

const styles = {
  wrapper: { display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", padding: "60px 0", textAlign: "center" },
  iconBox: { width: "56px", height: "56px", borderRadius: "14px", background: "var(--bg-tertiary)", display: "flex", alignItems: "center", justifyContent: "center" },
  title: { fontSize: "18px", fontWeight: "600", color: "var(--text-primary)", margin: 0 },
  text: { fontSize: "14px", color: "var(--text-muted)", margin: 0 },
};

export default RoadmapEmpty;