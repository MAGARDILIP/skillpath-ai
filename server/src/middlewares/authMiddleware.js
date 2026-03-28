const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { ApiError } = require("../utils/apiResponse");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Unauthorized — no token provided");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      throw new ApiError(401, "Unauthorized — user not found");
    }

    req.user = user;
    next();
  } catch (error) {
    next(new ApiError(401, "Unauthorized — invalid token"));
  }
};

module.exports = { protect }; 
