const Input = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label
          htmlFor={name}
          style={{
            fontSize: "13px",
            fontWeight: "500",
            color: "var(--text-secondary)",
          }}
        >
          {label}
        </label>
      )}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          padding: "11px 14px",
          border: `1.5px solid ${error ? "var(--danger)" : "var(--border)"}`,
          borderRadius: "8px",
          fontSize: "14px",
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
          outline: "none",
          transition: "border-color 0.15s",
          width: "100%",
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
        onBlur={(e) =>
          (e.target.style.borderColor = error ? "var(--danger)" : "var(--border)")
        }
      />
      {error && (
        <span style={{ fontSize: "12px", color: "var(--danger)" }}>{error}</span>
      )}
    </div>
  );
};

export default Input;