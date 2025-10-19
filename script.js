// Ambil elemen
const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

// Ambil data dari localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render daftar
function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo.text;

    if (todo.done) li.classList.add("selesai");

    // Klik item → toggle selesai
    li.addEventListener("click", () => {
      todo.done = !todo.done;
      saveAndRender();
    });

    // Tombol hapus
    const delBtn = document.createElement("button");
    delBtn.textContent = "Hapus";
    delBtn.classList.add("delete-btn");
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      todos.splice(index, 1);
      saveAndRender();
    });

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

// Simpan & render ulang
function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

// Tambah tugas
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (value === "") return;
  todos.push({ text: value, done: false });
  input.value = "";
  saveAndRender();
});

// Jalankan pertama kali
renderTodos();