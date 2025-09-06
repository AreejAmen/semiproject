
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginVerifyForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // نجيب الـ username اللى خزناه فى الخطوة الأولى
    const username = sessionStorage.getItem("username");
    const otpCode = form.otpCode.value.trim();

    try {
      // POST -> /auth/login/verify
      const res = await fetch("/auth/login/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, otpCode }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Login successful!");
        // نخزن الـ token عشان نستخدمه فى باقى الريكوستات
        sessionStorage.setItem("authToken", data.token);
        window.location.href = "/"; // نحوله للهوم
      } else {
        alert(data.error || data.message || "OTP verification failed");
      }
    } catch (err) {
      console.error("Login verify error:", err);
      alert("Server error during OTP verification");
    }
  });
});