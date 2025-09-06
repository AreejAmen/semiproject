const { SessionData } = require("../../models/session");
const { UserData } = require("../../models/user");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const LoginStart = async (req, res) => {
  try {
    let { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Missing username or password" });
    }

    let user = await UserData.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    let isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Wrong password" });
    }

    // بعمل اوتوبى جديد
    let newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = newOtp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 دقائق صلاحية
    await user.save();

    // للديباج فقط (OTP في التيرمينال)
    console.log(`OTP for ${username}: ${newOtp}`);

    // نرجع JSON مع OTP بدل التيرمينال
    return res.status(200).json({
      message: "OTP generated successfully",
      username: user.username,   
      otp: newOtp                
    });

  } catch (err) {
    console.error("LoginStart error:", err);
    return res.status(500).json({ error: "Server error in LoginStart" });
  }
};


const LoginVerify = async (req, res) => {
  try {
    let { username, otpCode } = req.body;

    if (!username || !otpCode) {
      return res.status(400).send("Missing username or OTP code");
    }

    let user = await UserData.findOne({ username });
    if (!user) return res.status(404).send("User not found");

    if (!user.otp || !user.otpExpiry) return res.status(401).send("No active OTP");
    if (user.otpExpiry < new Date()) {
      user.otp = null;
      user.otpExpiry = null;
      await user.save();
      return res.status(401).send("OTP expired");
    }

    if (user.otp.toString() !== otpCode.toString().trim()) {
      return res.status(401).send("Invalid OTP code");
    }

    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    const accessToken = crypto.randomBytes(32).toString("hex");

    const newSession = new SessionData({
      username: user.username,
      token: accessToken,
      role: user.role,
      expiry: new Date(Date.now() + 60 * 60 * 1000),
    });
    await newSession.save();

    const safeUser = await UserData.findById(user._id).select("-password");

    return res.status(200).json({
      message: "Login successful",
      user: safeUser,
      token: accessToken,
    });

  } catch (err) {
    console.error("LoginVerify error:", err);
    return res.status(500).json({ error: "Server error in LoginVerify" });
  }
};

module.exports = { LoginStart, LoginVerify };