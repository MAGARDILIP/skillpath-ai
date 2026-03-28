export const RESOURCE_TYPE_ICONS = {
  video:         "video",
  article:       "article",
  documentation: "docs",
  practice:      "practice",
};

export const ROADMAP_TOPICS = [
  { value: "dsa",           label: "DSA",            icon: "Code2"       },
  { value: "react",         label: "React",          icon: "Layers"      },
  { value: "nodejs",        label: "Node.js",        icon: "Server"      },
  { value: "system design", label: "System Design",  icon: "GitBranch"   },
  { value: "javascript",    label: "JavaScript",     icon: "FileCode"    },
];

export const STATUS_CONFIG = {
  completed: { label: "Completed",  color: "var(--success)", bg: "var(--success-light)" },
  available: { label: "Available",  color: "var(--accent)",  bg: "var(--accent-light)"  },
  locked:    { label: "Locked",     color: "var(--text-muted)", bg: "var(--bg-tertiary)" },
};