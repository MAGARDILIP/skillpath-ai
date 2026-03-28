const variants = {
  success: { background: "var(--success-light)", color: "var(--success)" },
  danger:  { background: "var(--danger-light)",  color: "var(--danger)"  },
  warning: { background: "var(--warning-light)", color: "var(--warning)" },
  accent:  { background: "var(--accent-light)",  color: "var(--accent)"  },
  default: { background: "var(--bg-tertiary)",   color: "var(--text-secondary)" },
};

const Badge = ({ children, variant = "default" }) => (
  <span
    style={{
      ...variants[variant],
      padding: "3px 10px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "600",
      display: "inline-block",
    }}
  >
    {children}
  </span>
);

export default Badge;