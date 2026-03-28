import { Sun, Moon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../store/slices/themeSlice";

const ThemeToggle = () => {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      title="Toggle theme"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "34px",
        height: "34px",
        background: "var(--bg-tertiary)",
        border: "1.5px solid var(--border)",
        borderRadius: "8px",
        cursor: "pointer",
        color: "var(--text-primary)",
        transition: "background 0.15s",
      }}
    >
      {mode === "light"
        ? <Moon size={16} />
        : <Sun  size={16} />
      }
    </button>
  );
};

export default ThemeToggle;