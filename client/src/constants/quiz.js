export const TOPIC_OPTIONS = [
  { value: "all",           label: "All Topics"   },
  { value: "dsa",           label: "DSA"           },
  { value: "react",         label: "React"         },
  { value: "nodejs",        label: "Node.js"       },
  { value: "system design", label: "System Design" },
  { value: "javascript",    label: "JavaScript"    },
];

export const TOPIC_OPTIONS_NO_ALL = TOPIC_OPTIONS.filter(
  (t) => t.value !== "all"
);

export const DIFFICULTY_OPTIONS = [
  { value: "all",          label: "All Levels"   },
  { value: "beginner",     label: "Beginner"     },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced",     label: "Advanced"     },
];

export const DIFFICULTY_OPTIONS_NO_ALL = DIFFICULTY_OPTIONS.filter(
  (d) => d.value !== "all"
);