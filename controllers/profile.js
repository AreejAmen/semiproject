const { UserData } = require("../models/user");
const bcrypt = require("bcrypt");
const { getCurrentUser } = require("../utiles/auth");

const GetProfile = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const user = await UserData.findOne({ username: current.user.username }).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json(user);
  } catch (err) {
    console.error("GetProfile error:", err);
    return res.status(500).json({ error: "Server error in GetProfile" });
  }
};


const ChangePassword = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const { oldPassword, newPassword } = req.body;
    const user = current.user;

    // تأكيد الباسورد القديم
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ error: "Old password incorrect" });

    // تحديث الباسورد الجديد
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error("ChangePassword error:", err);
    return res.status(500).json({ error: "Server error in ChangePassword" });
  }
};


const ChangeLSName = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const { firstName, lastName } = req.body;

    const user = await UserData.findOneAndUpdate(
      { username: current.user.username },
      { firstName, lastName },
      { new: true }
    );

    if (!user) return res.status(404).json({ error: "User not found" });

    return res.json({ message: "Name updated successfully", user });
  } catch (err) {
    console.error("ChangeLSName error:", err);
    return res.status(500).json({ error: "Server error in ChangeLSName" });
  }
};


const EnableOtp = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    
    const user = await UserData.findOneAndUpdate(
      { username: current.user.username },
      { otpEnabled: true }, 
      { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ error: "User not found" });

    return res.json({ message: "OTP enabled successfully", user });
  } catch (err) {
    console.error("EnableOtp error:", err);
    return res.status(500).json({ error: "Server error in EnableOtp" });
  }
};

module.exports = { GetProfile, ChangePassword, ChangeLSName, EnableOtp };