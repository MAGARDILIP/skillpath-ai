const openai = require("../config/openai");

// Generate MCQ quiz questions for a topic
const generateQuizQuestions = async (topic, difficulty, count = 10) => {
  const prompt = `
Generate ${count} multiple choice questions for the topic "${topic}" at ${difficulty} level.

Rules:
- Each question must have exactly 4 options
- Only one option is correct
- correctAnswer is the index (0-3) of the correct option
- Include a brief explanation for the correct answer
- Questions must be practical and interview-relevant
- No repeated questions

Respond ONLY with a valid JSON array. No extra text, no markdown, no backticks.

Format:
[
  {
    "question": "question text here",
    "options": ["option A", "option B", "option C", "option D"],
    "correctAnswer": 0,
    "explanation": "explanation here"
  }
]
`;

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 3000,
  });

  const raw = response.choices[0].message.content.trim();
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
};

// Generate a learning roadmap for any topic
const generateRoadmap = async (topic) => {
  const prompt = `
Create a structured learning roadmap for "${topic}".

Rules:
- 6 to 8 nodes in logical learning order
- Each node builds on the previous
- Include 2 resources per node (mix of videos, articles, practice)
- estimatedHours should be realistic (2-16 hours per node)
- Resources must have real, working URLs from YouTube, MDN, GeeksForGeeks, LeetCode, or similar

Respond ONLY with a valid JSON object. No extra text, no markdown, no backticks.

Format:
{
  "title": "roadmap title",
  "description": "one line description",
  "nodes": [
    {
      "id": "unique-slug",
      "title": "node title",
      "description": "what this covers",
      "order": 1,
      "status": "available",
      "estimatedHours": 6,
      "resources": [
        { "title": "resource title", "url": "https://...", "type": "video" },
        { "title": "resource title", "url": "https://...", "type": "article" }
      ]
    }
  ]
}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 3000,
  });

  const raw = response.choices[0].message.content.trim();
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
};

module.exports = { generateQuizQuestions, generateRoadmap };