document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("categoryForm");
  const list = document.getElementById("categoryList");

  async function loadCategories() {
    const token = sessionStorage.getItem("authToken");
    if (!token) return alert("Token not found. Please login first.");

    try {
      const res = await fetch("/api/categories", {
        method: "GET",
        headers: { token },
      });

      const data = await res.json();

      if (res.ok) {
        list.innerHTML = "";
        data.forEach((cat) => {
          const li = document.createElement("li");
          li.textContent = cat.name;

          const delBtn = document.createElement("button");
          delBtn.textContent = "Delete";
          delBtn.addEventListener("click", () => deleteCategory(cat._id));

          li.appendChild(delBtn);
          list.appendChild(li);
        });
      } else {
        alert(data.error || "Failed to load categories");
      }
    } catch (err) {
      console.error("Load categories error:", err);
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const token = sessionStorage.getItem("authToken");
    if (!token) return alert("Token not found. Please login first.");

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ name }),
      });

      if (res.ok) {
        alert("Category created");
        form.reset();
        loadCategories();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to create category");
      }
    } catch (err) {
      console.error("Create category error:", err);
    }
  });

  async function deleteCategory(id) {
    const token = sessionStorage.getItem("authToken");
    if (!token) return alert("Token not found. Please login first.");

    try {
      const res = await fetch(`/api/categories/${id}`, {
        method: "DELETE",
        headers: { token },
      });

      if (res.ok) {
        alert("Category deleted");
        loadCategories();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete category");
      }
    } catch (err) {
      console.error("Delete category error:", err);
    }
  }

  loadCategories();
});