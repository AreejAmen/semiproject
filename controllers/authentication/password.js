const { UserData } = require("../../models/user"); // ✅ خلي بالك models مش Models
const crypto = require("crypto");
const bcrypt = require("bcrypt");


const ForgetPassword = async (req, res) => {
  try {
    let { email } = req.body;

    if (!email) {
      return res.status(400).send("Email required");
    }

    
    let user = await UserData.findOne({ email });
    if (!user) {
      return res.status(400).send("User not found");
    }

    //بعنل راندوم توكن
    const resetToken = crypto.randomBytes(32).toString("hex");
    const expiry = Date.now() + 5 * 60 * 1000; 

  
    await UserData.findOneAndUpdate(
      { email: email },
      {
        passwordResetToken: resetToken,
        passwordResetTokenExpiry: expiry,
      },
      { new: true }
    );

    return res.status(200).json({
      message: "Password reset token created successfully",
      resetToken, 
    });
  } catch (err) {
    console.error("ForgetPassword error:", err);
    return res.status(500).send("Server error in ForgetPassword");
  }
};


 // ResetPassword Controller
 
const ResetPassword = async (req, res) => {
  try {
    let { passwordResetToken } = req.query;
    let { newPassword, confirmPassword } = req.body;

    
    if (!passwordResetToken) {
      return res.status(400).send("Password reset token required");
    }
    if (!newPassword || !confirmPassword) {
      return res.status(400).send("New password and confirm password are required");
    }
    if (newPassword !== confirmPassword) {
      return res.status(400).send("Passwords do not match");
    }

    //بدور عاليوزر بالتوكن
    let user = await UserData.findOne({ passwordResetToken });
    if (!user) {
      return res.status(400).send("Invalid or expired token");
    }

    // 
    
    if (!user.passwordResetTokenExpiry || user.passwordResetTokenExpiry < new Date()) {
   return res.status(400).send("Password reset token expired");
   }

    
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    
    await UserData.findOneAndUpdate(
      { email: user.email },
      {
        password: hashedPassword,
        passwordResetToken: null,
        passwordResetTokenExpiry: null,
      },
      { new: true }
    );

    return res.status(200).send("Password reset successfully");
  } catch (err) {
    console.error("ResetPassword error:", err);
    return res.status(500).send("Server error in ResetPassword");
  }
};

module.exports = { ForgetPassword, ResetPassword };