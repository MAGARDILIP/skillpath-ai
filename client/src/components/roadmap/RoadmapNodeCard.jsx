import {
  CheckCircle,
  Circle,
  Clock,
  ExternalLink,
  Video,
  FileText,
  Code,
  BookOpen,
} from "lucide-react";
import Card from "../common/Card";
import Badge from "../common/Badge";
import { STATUS_CONFIG } from "../../constants/roadmap";

const RESOURCE_ICONS = {
  video:         Video,
  article:       FileText,
  documentation: BookOpen,
  practice:      Code,
};

const ResourceLink = ({ resource }) => {
  const Icon = RESOURCE_ICONS[resource.type] || FileText;
  return (
    <a href={resource.url} target="_blank" rel="noreferrer" style={styles.resource}>
      <Icon size={13} color="var(--accent)" />
      <span style={{ fontSize: "12px" }}>{resource.title}</span>
      <ExternalLink size={11} color="var(--text-muted)" />
    </a>
  );
};

const NodeConnector = ({ config, isCompleted, onToggle }) => (
  <div style={styles.connector}>
    <button
      onClick={onToggle}
      style={{
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        border: "2px solid",
        borderColor: config.color,
        background: config.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "all 0.2s",
        flexShrink: 0,
      }}
    >
      {isCompleted
        ? <CheckCircle size={16} color={config.color} />
        : <Circle      size={16} color={config.color} />
      }
    </button>
    <div style={styles.line} />
  </div>
);

const NodeHeader = ({ node, index, isCompleted, config }) => (
  <div style={styles.cardHeader}>
    <div style={styles.cardLeft}>
      <span style={styles.orderNum}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 style={styles.title}>{node.title}</h3>
        <p style={styles.description}>{node.description}</p>
      </div>
    </div>
    <div style={styles.cardRight}>
      <Badge variant={isCompleted ? "success" : "accent"}>
        {config.label}
      </Badge>
      <span style={styles.hours}>
        <Clock size={12} color="var(--text-muted)" />
        <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
          {node.estimatedHours}h
        </span>
      </span>
    </div>
  </div>
);

const RoadmapNodeCard = ({ node, index, onToggle }) => {
  const isCompleted  = node.status === "completed";
  const config       = STATUS_CONFIG[node.status] || STATUS_CONFIG.available;
  const hasResources = node.resources && node.resources.length > 0;

  return (
    <div style={styles.wrapper}>
      <NodeConnector
        config={config}
        isCompleted={isCompleted}
        onToggle={onToggle}
      />
      <Card style={{ flex: 1, padding: "20px", opacity: node.status === "locked" ? 0.5 : 1 }}>
        <NodeHeader
          node={node}
          index={index}
          isCompleted={isCompleted}
          config={config}
        />
        {hasResources && (
          <div style={styles.resources}>
            {node.resources.map((r, i) => (
              <ResourceLink key={i} resource={r} />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
  },
  connector: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "20px",
    flexShrink: 0,
  },
  line: {
    width: "2px",
    flex: 1,
    minHeight: "20px",
    background: "var(--border)",
    marginTop: "4px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
  },
  cardLeft: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },
  cardRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "8px",
    flexShrink: 0,
  },
  orderNum: {
    fontSize: "22px",
    fontWeight: "800",
    color: "var(--border)",
    lineHeight: 1,
    flexShrink: 0,
  },
  title: {
    fontSize: "15px",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: "0 0 4px",
  },
  description: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    margin: 0,
  },
  hours: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  resources: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "14px",
    paddingTop: "14px",
    borderTop: "1px solid var(--border)",
  },
  resource: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "5px 10px",
    background: "var(--accent-light)",
    borderRadius: "6px",
    fontSize: "12px",
    color: "var(--accent)",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default RoadmapNodeCard;