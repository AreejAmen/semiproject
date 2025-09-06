// utils/auth.js
const { SessionData } = require("../models/session");
const { UserData } = require("../models/user");

async function getCurrentUser(req, res) {
  const token = req.headers.token || req.headers['authorization'];
  if (!token) {
    res.status(401).json({ error: "Not Authenticated" });
    return null;
  }

  const session = await SessionData.findOne({ token });
  if (!session) {
    res.status(401).json({ error: "Invalid or expired session" });
    return null;
  }

  const user = await UserData.findOne({ username: session.username });
  if (!user) {
    res.status(401).json({ error: "User not found" });
    return null;
  }

  return { session, user };
}

module.exports = { getCurrentUser };