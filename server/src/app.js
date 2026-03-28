require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");

const { defaultLimiter, aiLimiter, authLimiter } = require("./middlewares/rateLimiter");

const app = express();

// Connect database
connectDB();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: "Too many requests from this IP, please try again after 15 minutes",
});



app.use("/api",          defaultLimiter);
app.use("/api/ai",       aiLimiter);
app.use("/api/auth",     require("./routes/authRoutes"));
app.use("/api/quiz",     require("./routes/quizRoutes"));
app.use("/api/progress", require("./routes/progressRoutes"));
app.use("/api/roadmap",  require("./routes/roadmapRoutes"));
app.use("/api/ai",       require("./routes/aiRoutes"));

// Core middleware
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

// Logging in development
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes (we'll add these as we build each feature)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/quiz", require("./routes/quizRoutes"));       
app.use("/api/progress", require("./routes/progressRoutes"));
// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "SkillPath API is running" });
});

app.use((err, req, res, next) => {
  console.error("FULL ERROR:", err);
  next(err);
});

app.use("/api/roadmap", require("./routes/roadmapRoutes"));

app.use("/api/ai", require("./routes/aiRoutes"));

// Global error handler — must be last
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
