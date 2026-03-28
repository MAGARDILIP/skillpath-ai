const variants = {
  primary: {
    background: "var(--accent)",
    color: "#fff",
    border: "none",
  },
  secondary: {
    background: "transparent",
    color: "var(--text-primary)",
    border: "1.5px solid var(--border)",
  },
  danger: {
    background: "var(--danger)",
    color: "#fff",
    border: "none",
  },
  ghost: {
    background: "var(--accent-light)",
    color: "var(--accent)",
    border: "none",
  },
};

const sizes = {
  sm: { padding: "6px 14px", fontSize: "13px" },
  md: { padding: "10px 20px", fontSize: "14px" },
  lg: { padding: "13px 28px", fontSize: "15px" },
};

const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...variants[variant],
        ...sizes[size],
        width: fullWidth ? "100%" : "auto",
        borderRadius: "8px",
        fontWeight: "600",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        transition: "opacity 0.15s, transform 0.1s",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
      }}
    >
      {children}
    </button>
  );
};

export default Button;