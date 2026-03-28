const rateLimit = require("express-rate-limit");

const defaultLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: "Too many requests, try again later" },
});

const aiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,                   // 10 AI requests per hour
  message: { success: false, message: "AI request limit reached, try again in an hour" },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: "Too many auth attempts, try again later" },
});

module.exports = { defaultLimiter, aiLimiter, authLimiter };