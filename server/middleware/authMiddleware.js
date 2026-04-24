const jwt = require("jsonwebtoken");

// ✅ VERIFY TOKEN ONLY
exports.verifyToken = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  if (token.startsWith("Bearer ")) {
    token = token.slice(7);
  }

  try {
    const decoded = jwt.verify(token, "secretkey");

    console.log("DECODED TOKEN:", decoded); // debug

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ SIMPLE ADMIN CHECK (FROM TOKEN)
exports.isAdmin = (req, res, next) => {
  console.log("ROLE FROM TOKEN:", req.user.role); // debug

  if (req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied" });
  }
};