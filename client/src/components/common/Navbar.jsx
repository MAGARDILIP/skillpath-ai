import { Link, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import ThemeToggle from "./ThemeToggle";
import Button from "./Button";
import {
  LayoutDashboard, BookOpen,
  Map, LogOut, User, Sparkles,
} from "lucide-react";

const NAV_LINKS = [
  { path: "/dashboard",  label: "Dashboard",  icon: LayoutDashboard },
  { path: "/quizzes",    label: "Quizzes",     icon: BookOpen        },
  { path: "/roadmap",    label: "Roadmap",     icon: Map             },
  { path: "/ai-studio",  label: "AI Studio",   icon: Sparkles        },
];

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const location = useLocation();

  return (
    <nav style={styles.nav}>
      <Link to="/dashboard" style={styles.brand}>
        SkillPath AI
      </Link>

      <div style={styles.links}>
        {NAV_LINKS.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname.startsWith(path);
          return (
            <Link
              key={path}
              to={path}
              style={{
                ...styles.link,
                ...(isActive ? styles.active : {}),
              }}
            >
              <Icon size={15} />
              {label}
            </Link>
          );
        })}
      </div>

      <div style={styles.right}>
        <div style={styles.userChip}>
          <User size={14} color="var(--text-secondary)" />
          <span style={styles.username}>{user?.name}</span>
        </div>
        <ThemeToggle />
        <Button variant="secondary" size="sm" onClick={handleLogout}>
          <LogOut size={14} />
          Logout
        </Button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    height: "64px",
    background: "var(--bg-primary)",
    borderBottom: "1px solid var(--border)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "var(--shadow)",
  },
  brand: {
    fontSize: "18px",
    fontWeight: "700",
    color: "var(--accent)",
    textDecoration: "none",
    letterSpacing: "-0.3px",
  },
  links: { display: "flex", gap: "4px" },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "7px 14px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "var(--text-secondary)",
    fontSize: "14px",
    fontWeight: "500",
    transition: "background 0.15s, color 0.15s",
  },
  active: {
    background: "var(--accent-light)",
    color: "var(--accent)",
  },
  right: { display: "flex", alignItems: "center", gap: "10px" },
  userChip: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "5px 10px",
    background: "var(--bg-tertiary)",
    borderRadius: "8px",
  },
  username: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    fontWeight: "500",
  },
};

export default Navbar;