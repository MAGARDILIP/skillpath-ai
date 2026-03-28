import useAuth from "../hooks/useAuth";

const Dashboard = () => {
  const { user, handleLogout } = useAuth();

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1 style={{ color: "#4f46e5" }}>Welcome, {user?.name} 👋</h1>
      <p style={{ color: "#6b7280" }}>Your SkillPath dashboard is coming in Phase 2.</p>
      <button
        onClick={handleLogout}
        style={{
          marginTop: "24px",
          padding: "10px 20px",
          background: "#ef4444",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;