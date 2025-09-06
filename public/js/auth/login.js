
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginStartForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = form.username.value.trim();
    const password = form.password.value;

    try {
      // POST -> /auth/login/start
      const res = await fetch("/auth/login/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("OTP sent! Please verify.");
        // نخزن الـ username مؤقتاً لحد ما نتحقق من OTP
        sessionStorage.setItem("username", username);
        window.location.href = "/auth/login/verify"; // بروح للخطوة التانية
      } else {
        alert(data.error || data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login start error:", err);
      alert("Server error during login start");
    }
  });
});