
document.addEventListener("DOMContentLoaded", () => {
  const profileInfo = document.getElementById("profileInfo");
  const nameForm = document.getElementById("changeNameForm");
  const passwordForm = document.getElementById("changePasswordForm");
  const otpForm = document.getElementById("enableOtpForm");

  
  async function loadProfile() {
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch("/profile", {
        method: "GET",
        headers: { token },
      });

      const data = await res.json();

      if (res.ok) {
        profileInfo.innerHTML = `
          <p><strong>Username:</strong> ${data.username}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
        `;
      } else {
        alert(data.error || data.message || "Failed to load profile");
      }
    } catch (err) {
      console.error("Profile load error:", err);
    }
  }

  //  Change name
  nameForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const firstName = nameForm.firstName.value.trim();
    const lastName = nameForm.lastName.value.trim();
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch("/profile/change-first-last-name", {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ firstName, lastName }),
      });

      if (res.ok) {
        alert("Name updated");
        loadProfile();
      } else {
        const data = await res.json();
        alert(data.error || data.message || "Failed to update name");
      }
    } catch (err) {
      console.error("Name change error:", err);
    }
  });

  //  Change password
  passwordForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const oldPassword = passwordForm.oldPassword.value;
    const newPassword = passwordForm.newPassword.value;
    const confirmPassword = passwordForm.confirmPassword.value;
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch("/profile/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ oldPassword, newPassword, confirmPassword }),
      });

      if (res.ok) {
        alert("Password changed");
      } else {
        const data = await res.json();
        alert(data.error || data.message || "Failed to change password");
      }
    } catch (err) {
      console.error("Password change error:", err);
    }
  });

  //  Enable/Disable OTP
  otpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const enableOtp = otpForm.enableOtp.checked;
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch("/profile/enable-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ enableOtp }),
      });

      if (res.ok) {
        alert("OTP setting updated");
      } else {
        const data = await res.json();
        alert(data.error || data.message || "Failed to update OTP");
      }
    } catch (err) {
      console.error("OTP update error:", err);
    }
  });

  loadProfile();
});