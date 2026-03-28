import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";
import {
  BarChart2, Target, Flame, BookOpenCheck,
  ClipboardList, TrendingUp, AlertTriangle,Hand
} from "lucide-react";
import Navbar from "../components/common/Navbar";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import useProgress from "../hooks/useProgress";

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatCard = ({ label, value, accent, icon: Icon }) => (
  <Card style={{ padding: "20px 24px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <p style={styles.statLabel}>{label}</p>
        <p style={{ ...styles.statValue, color: accent }}>{value}</p>
      </div>
      <div style={{
        width: "38px", height: "38px",
        borderRadius: "10px",
        background: `${accent}18`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={18} color={accent} />
      </div>
    </div>
  </Card>
);

const WeakAreaBar = ({ topic, percentage }) => (
  <div>
    <div style={styles.weakRow}>
      <span style={styles.weakTopic}>
        {topic.charAt(0).toUpperCase() + topic.slice(1)}
      </span>
      <span style={styles.weakScore}>{percentage}%</span>
    </div>
    <div style={styles.barBg}>
      <div style={{
        ...styles.barFill,
        width: `${percentage}%`,
        background: percentage < 40 ? "var(--danger)" : "var(--warning)",
      }} />
    </div>
  </div>
);

const EmptyState = ({ icon: Icon, iconColor = "var(--text-muted)", text, actionLabel, onAction }) => (
  <div style={styles.emptyBox}>
    <div style={{
      width: "48px", height: "48px",
      borderRadius: "12px",
      background: "var(--bg-tertiary)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <Icon size={22} color={iconColor} />
    </div>
    <p style={styles.emptyText}>{text}</p>
    {actionLabel && onAction && (
      <Button variant="ghost" size="sm" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);

const RecentAttemptsTable = ({ attempts }) => (
  <table style={styles.table}>
    <thead>
      <tr>
        {["Topic", "Score", "Percentage", "Date"].map((h) => (
          <th key={h} style={styles.th}>{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {attempts.map((a, i) => (
        <tr key={i} style={{
          background: i % 2 === 0 ? "var(--bg-secondary)" : "transparent",
        }}>
          <td style={styles.td}>
            {a.topic.charAt(0).toUpperCase() + a.topic.slice(1)}
          </td>
          <td style={styles.td}>{a.score}/{a.totalQuestions}</td>
          <td style={styles.td}>
            <Badge variant={a.percentage >= 60 ? "success" : "danger"}>
              {a.percentage}%
            </Badge>
          </td>
          <td style={styles.td}>
            {new Date(a.attemptedAt).toLocaleDateString()}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

// ─── Main Dashboard ───────────────────────────────────────────────────────────

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { progress, weakAreas, loading } = useProgress();

  const topicChartData = progress?.topicStats?.map((t) => ({
    topic: t.topic.charAt(0).toUpperCase() + t.topic.slice(1),
    score: t.averagePercentage,
  })) || [];

  const recentAttempts = progress?.attempts?.slice(-5).reverse() || [];

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }}>
        <Navbar />
        <div style={styles.loadingState}>
          <p style={{ color: "var(--text-muted)" }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }}>
      <Navbar />
      <div style={styles.container}>

        {/* Welcome */}
        <div style={styles.welcome}>
          <div>
            <h1 style={styles.heading}>Welcome back, {user?.name} <Hand style={{ transform: "rotate(-25deg)" }} size={20} color="var(--success)" /></h1>
            <p style={styles.subtext}>Track your learning progress below</p>
          </div>
          <Button onClick={() => navigate("/quizzes")}>
            Start a Quiz →
          </Button>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          <StatCard
            label="Quizzes Taken"
            value={progress?.attempts?.length || 0}
            accent="var(--accent)"
            icon={BookOpenCheck}
          />
          <StatCard
            label="Topics Covered"
            value={progress?.topicStats?.length || 0}
            accent="#0891b2"
            icon={TrendingUp}
          />
          <StatCard
            label="Weak Areas"
            value={weakAreas?.length || 0}
            accent="var(--danger)"
            icon={AlertTriangle}
          />
          <StatCard
            label="Current Streak"
            value={`${user?.streak?.current || 0} days`}
            accent="var(--success)"
            icon={Flame}
          />
        </div>

        {/* Charts row */}
        <div style={styles.row}>
          <Card>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Topic Performance</h2>
              <BarChart2 size={18} color="var(--text-muted)" />
            </div>
            {topicChartData.length === 0 ? (
              <EmptyState
                icon={BarChart2}
                text="No quiz data yet. Take a quiz to see your performance!"
                actionLabel="Browse Quizzes"
                onAction={() => navigate("/quizzes")}
              />
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={topicChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="topic" tick={{ fontSize: 12, fill: "var(--text-secondary)" }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "var(--text-secondary)" }} />
                  <Tooltip
                    formatter={(v) => [`${v}%`, "Score"]}
                    contentStyle={{
                      background: "var(--bg-primary)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--text-primary)",
                    }}
                  />
                  <Bar dataKey="score" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </Card>

          <Card>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Weak Areas</h2>
              <Target size={18} color="var(--text-muted)" />
            </div>
            {weakAreas.length === 0 ? (
              <EmptyState
                icon={Target}
                iconColor="var(--success)"
                text="No weak areas detected yet. Keep quizzing!"
              />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {weakAreas.map((area) => (
                  <WeakAreaBar
                    key={area.topic}
                    topic={area.topic}
                    percentage={area.averagePercentage}
                  />
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Recent attempts */}
        <Card>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Recent Attempts</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {recentAttempts.length > 0 && (
                <Badge variant="accent">{recentAttempts.length} recent</Badge>
              )}
              <ClipboardList size={18} color="var(--text-muted)" />
            </div>
          </div>
          {recentAttempts.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              text="No attempts yet. Start your first quiz!"
              actionLabel="Go to Quizzes"
              onAction={() => navigate("/quizzes")}
            />
          ) : (
            <RecentAttemptsTable attempts={recentAttempts} />
          )}
        </Card>

      </div>
    </div>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = {
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "32px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  loadingState: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "60vh",
  },
  welcome: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "700",
    color: "var(--text-primary)",
    margin: 0,
  },
  subtext: {
    color: "var(--text-secondary)",
    marginTop: "4px",
    fontSize: "14px",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
  },
  statLabel: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    margin: "0 0 6px",
    fontWeight: "500",
  },
  statValue: {
    fontSize: "28px",
    fontWeight: "700",
    margin: 0,
    lineHeight: 1.2,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: 0,
  },
  emptyBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    padding: "32px 0",
    textAlign: "center",
  },
  emptyText: {
    color: "var(--text-muted)",
    fontSize: "14px",
    maxWidth: "240px",
    lineHeight: 1.5,
  },
  weakRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
  },
  weakTopic: {
    fontSize: "14px",
    color: "var(--text-primary)",
    fontWeight: "500",
  },
  weakScore: {
    fontSize: "14px",
    color: "var(--text-secondary)",
  },
  barBg: {
    height: "6px",
    background: "var(--bg-tertiary)",
    borderRadius: "4px",
  },
  barFill: {
    height: "6px",
    borderRadius: "4px",
    transition: "width 0.4s ease",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "10px 12px",
    fontSize: "13px",
    color: "var(--text-secondary)",
    borderBottom: "1px solid var(--border)",
    fontWeight: "500",
  },
  td: {
    padding: "12px",
    fontSize: "14px",
    color: "var(--text-primary)",
  },
};

export default Dashboard;