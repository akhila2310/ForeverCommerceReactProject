const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    // ✅ Read token from Authorization header (sent by frontend)
    const authHeader = req.headers.authorization;

    console.log("🔐 Received header:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("❌ No Bearer token found in headers");
      return res.status(401).json({
        success: false,
        message: "Token missing or invalid. Please login again.",
      });
    }

    // ✅ Extract actual token value
    const token = authHeader.split(" ")[1];
    console.log("🔐 Received token:", token);

    // ✅ Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Decoded token:", decoded);

    req.user = decoded.id; // attach user ID
    next();
  } catch (error) {
    console.error("JWT verification failed:", error.message);
    res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please login again.",
    });
  }
};

module.exports = auth;
