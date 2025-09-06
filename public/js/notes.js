
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("noteForm");
  const list = document.getElementById("noteList");

  async function loadNotes() {
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch("/notes", {
        method: "GET",
        headers: { token },
      });

      const data = await res.json();

      if (res.ok) {
        list.innerHTML = "";
        data.forEach((note) => {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${note.title}</strong>: ${note.content} (Category: ${note.categoryName})`;

          // زرار delete لكل نوت
          const delBtn = document.createElement("button");
          delBtn.textContent = "Delete";
          delBtn.addEventListener("click", () => deleteNote(note._id));

          li.appendChild(delBtn);
          list.appendChild(li);
        });
      } else {
        alert(data.error || data.message || "Failed to load notes");
      }
    } catch (err) {
      console.error("Load notes error:", err);
    }
  }

  // Create new note
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = form.title.value.trim();
    const content = form.content.value.trim();
    const categoryName = form.categoryName.value.trim();
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch("/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ title, content, categoryName }),
      });

      if (res.ok) {
        alert("Note created");
        form.reset();
        loadNotes();
      } else {
        const data = await res.json();
        alert(data.error || data.message || "Failed to create note");
      }
    } catch (err) {
      console.error("Create note error:", err);
    }
  });

  
  async function deleteNote(id) {
    const token = sessionStorage.getItem("authToken");

    try {
      const res = await fetch(`/notes/${id}`, {
        method: "DELETE",
        headers: { token },
      });

      if (res.ok) {
        alert("Note deleted");
        loadNotes();
      } else {
        const data = await res.json();
        alert(data.error || data.message || "Failed to delete note");
      }
    } catch (err) {
      console.error("Delete note error:", err);
    }
  }

 
  loadNotes();
});