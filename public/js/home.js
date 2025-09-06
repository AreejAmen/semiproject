
document.addEventListener("DOMContentLoaded", () => {
  const categoriesContainer = document.getElementById("homeCategories");
  const notesContainer = document.getElementById("homeNotes");

  async function loadHome() {
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch("/", {
        method: "GET",
        headers: { token },
      });

      const data = await res.json();

      if (res.ok) {
        //  عرض الكاتيجوريز
        categoriesContainer.innerHTML = "<h3>Categories</h3>";
        data.categories.forEach((cat) => {
          const div = document.createElement("div");
          div.textContent = cat.name;
          categoriesContainer.appendChild(div);
        });

        //  عرض النوتس
        notesContainer.innerHTML = "<h3>Notes</h3>";
        data.notes.forEach((note) => {
          const div = document.createElement("div");
          div.innerHTML = `<strong>${note.title}</strong>: ${note.content}`;
          notesContainer.appendChild(div);
        });
      } else {
        alert(data.error || data.message || "Failed to load homepage");
      }
    } catch (err) {
      console.error("Home error:", err);
    }
  }

  loadHome();
});