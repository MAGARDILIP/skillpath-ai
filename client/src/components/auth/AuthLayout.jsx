import ThemeToggle from "../common/ThemeToggle";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div style={styles.page}>
      <div style={styles.topBar}>
        <span style={styles.brand}>SkillPath AI</span>
        <ThemeToggle />
      </div>

      <div style={styles.center}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h1 style={styles.title}>{title}</h1>
            <p style={styles.subtitle}>{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "var(--bg-secondary)",
    display: "flex",
    flexDirection: "column",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 32px",
    borderBottom: "1px solid var(--border)",
    background: "var(--bg-primary)",
  },
  brand: {
    fontSize: "18px",
    fontWeight: "700",
    color: "var(--accent)",
    letterSpacing: "-0.3px",
  },
  center: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 24px",
  },
  card: {
    background: "var(--bg-primary)",
    border: "1px solid var(--border)",
    borderRadius: "16px",
    padding: "36px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "var(--shadow-md)",
  },
  cardHeader: {
    marginBottom: "24px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "700",
    color: "var(--text-primary)",
    margin: "0 0 6px",
  },
  subtitle: {
    fontSize: "14px",
    color: "var(--text-secondary)",
    margin: 0,
  },
};

export default AuthLayout;