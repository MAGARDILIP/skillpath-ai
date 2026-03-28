export const capitalize = (str = "") =>
  str.charAt(0).toUpperCase() + str.slice(1);

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

export const getScoreVariant = (percentage) => {
  if (percentage >= 80) return "success";
  if (percentage >= 50) return "warning";
  return "danger";
};

export const getScoreLabel = (percentage) => {
  if (percentage >= 80) return "Excellent!";
  if (percentage >= 60) return "Good job!";
  if (percentage >= 40) return "Keep practicing!";
  return "Needs improvement";
};

export const getDiffVariant = (difficulty) => {
  const map = { beginner: "success", intermediate: "warning", advanced: "danger" };
  return map[difficulty] || "default";
};