const Card = ({ children, style = {}, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        background: "var(--bg-primary)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "var(--shadow)",
        cursor: onClick ? "pointer" : "default",
        transition: "box-shadow 0.15s",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (onClick) e.currentTarget.style.boxShadow = "var(--shadow-md)";
      }}
      onMouseLeave={(e) => {
        if (onClick) e.currentTarget.style.boxShadow = "var(--shadow)";
      }}
    >
      {children}
    </div>
  );
};

export default Card;