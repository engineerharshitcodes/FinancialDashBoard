const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("📩 Request Body:", req.body);

    const user = await User.findOne({ email }).select("+password");

    console.log("👤 User from DB:", user);
    console.log("🔐 Password from DB:", user?.password);
    console.log("🔑 Password from Body:", password);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!password || !user.password) {
      return res.status(400).json({
        message: "Password missing in request or DB"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    console.log("✅ Password Match:", isMatch);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "login successful",
      token
    });

  } catch (error) {
    console.error("❌ ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

const protect = (req, res, next) => {
  try {
    let token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Bearer TOKEN
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};


module.exports = { loginUser,protect };