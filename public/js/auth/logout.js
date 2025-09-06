
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("logoutBtn");

  btn.addEventListener("click", async () => {
    // نجيب الـ token من التخزين
    const token = sessionStorage.getItem("authToken");

    try {
      // DELETE -> /auth/logout
      const res = await fetch("/auth/logout", {
        method: "DELETE",
        headers: { token }, // لازم الـ token للتأكد من السيشن
      });

      const data = await res.json();

      if (res.ok) {
        alert("Logged out successfully");
        // نمسح كل حاجة من الـ sessionStorage
        sessionStorage.clear();
        // نرجعه لصفحة الـ login
        window.location.href = "/auth/login/start";
      } else {
        alert(data.error || data.message || "Logout failed");
      }
    } catch (err) {
      console.error("Logout error:", err);
      alert("Server error during logout");
    }
  });
});