
document.addEventListener("DOMContentLoaded", () => {
  // نمسك الفورم من الـ DOM
  const form = document.getElementById("registerForm");

  // أول ما الفورم يتعمله submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // نمنع الصفحة من الـ reload

    // ناخد القيم من الفورم
    const username = form.username.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();

    try {
      // نبعت الريكوست للـ API بتاع التسجيل
      const res = await fetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // JSON data
        body: JSON.stringify({ username, email, password, firstName, lastName }),
      });

      const data = await res.json();

      // لو التسجيل نجح
      if (res.ok) {
        alert("Registration successful! Please login.");
        // بعد التسجيل الناجح يحوله لصفحة الـ login
        window.location.href = "/auth/login/start";
      } else {
        // لو حصل error نعرضه
        alert(data.error || data.message || "Registration failed");
      }
    } catch (err) {
      console.error("Register error:", err);
      alert("Server error during registration");
    }
  });
});