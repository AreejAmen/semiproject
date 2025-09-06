const { CategoryData } = require("../models/category");
const { NoteData } = require("../models/note");
const { SessionData } = require("../models/session");
const { UserData } = require("../models/user");

const Home = async (req, res) => {
  try {
    
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const session = await SessionData.findOne({ token });
    if (!session) {
      return res.status(401).json({ message: "Invalid or expired session" });
    }

    const user = await UserData.findOne({ username: session.username }).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const categories = await CategoryData.find({ ownerUsername: session.username });

    const notes = await NoteData.find({ ownerUsername: session.username });

    res.status(200).json({
      currentUser: {
        username: user.username,
        role: user.role
      },
      categories,
      notes
    });

  } catch (err) {
    console.error("Error in Home Controller:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { Home };