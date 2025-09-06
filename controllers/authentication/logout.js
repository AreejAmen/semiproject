const { SessionData } = require("../../models/session");

const Logout = async (req, res) => {
  try {
    // بقرا التوكن من Authorization header
    let token = req.headers.authorization;
    if (token && token.startsWith("Bearer ")) {
      token = token.slice(7); 
    }

    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    // بدور على سيشن
    const userSession = await SessionData.findOne({ token });
    if (!userSession) {
      return res.status(404).json({ message: "Can't logout, session not found" });
    }

    // 
    await SessionData.findOneAndDelete({ token });

    return res.json({ message: "Logged out successfully" });

  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({ message: "Server error in Logout" });
  }
};

module.exports = { Logout };