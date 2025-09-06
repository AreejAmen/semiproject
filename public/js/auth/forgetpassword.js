
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("forgetPasswordForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.email.value.trim();

    try {
      // POST -> /auth/forgot-password
      const res = await fetch("/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Password reset token sent! (check email)");
      } else {
        alert(data.error || data.message || "Error requesting reset");
      }
    } catch (err) {
      console.error("Forget password error:", err);
      alert("Server error during password reset request");
    }
  });
});
