
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("resetPasswordForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // ناخد الباسورد الجديد من الفورم
    const newPassword = form.newPassword.value;
    const confirmPassword = form.confirmPassword.value;

    // ناخد التوكين من الـ URL
    const params = new URLSearchParams(window.location.search);
    const token = params.get("passwordResetToken");

    try {
      // POST -> /auth/reset-password
      const res = await fetch(`/auth/reset-password?passwordResetToken=${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword, confirmPassword }),
      });

      if (res.ok) {
        alert("Password reset successful! Please login again.");
        window.location.href = "/auth/login/start"; // يرجع للـ login
      } else {
        const data = await res.json();
        alert(data.error || data.message || "Password reset failed");
      }
    } catch (err) {
      console.error("Reset password error:", err);
      alert("Server error during password reset");
    }
  });
});