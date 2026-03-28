const QuizProgress = ({ current, total, answered }) => {
  const percentage = Math.round((answered / total) * 100);

  return (
    <div style={styles.wrapper}>
      <div style={styles.row}>
        <span style={styles.label}>
          {answered} of {total} answered
        </span>
        <span style={styles.label}>{percentage}%</span>
      </div>
      <div style={styles.track}>
        <div style={{ ...styles.fill, width: `${percentage}%` }} />
      </div>
    </div>
  );
};

const styles = {
  wrapper: { display: "flex", flexDirection: "column", gap: "6px" },
  row: { display: "flex", justifyContent: "space-between" },
  label: { fontSize: "12px", color: "var(--text-muted)", fontWeight: "500" },
  track: {
    height: "6px",
    background: "var(--bg-tertiary)",
    borderRadius: "4px",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    background: "var(--accent)",
    borderRadius: "4px",
    transition: "width 0.3s ease",
  },
};

export default QuizProgress;