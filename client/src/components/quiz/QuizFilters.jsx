import Select from "../common/Select";
import Card from "../common/Card";
import { TOPIC_OPTIONS, DIFFICULTY_OPTIONS } from "../../constants/quiz";

const QuizFilters = ({ topic, difficulty, onTopicChange, onDifficultyChange }) => (
  <Card style={{ padding: "16px 24px" }}>
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      <Select
        label="Topic"
        name="topic"
        value={topic}
        onChange={(e) => onTopicChange(e.target.value)}
        options={TOPIC_OPTIONS}
      />
      <Select
        label="Difficulty"
        name="difficulty"
        value={difficulty}
        onChange={(e) => onDifficultyChange(e.target.value)}
        options={DIFFICULTY_OPTIONS}
      />
    </div>
  </Card>
);

export default QuizFilters;