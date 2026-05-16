let currentFilter = "all";
const API_URL = "http://localhost:5000/api/tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// 🔹 Load all tasks
async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    // task text
    const span = document.createElement("span");
    span.textContent = task.text;

// ✔️ complete toggle
span.style.cursor = "pointer";

if (task.completed) {
  span.style.textDecoration = "line-through";
}

span.onclick = async () => {
  await fetch(API_URL + "/" + task.id, {
    method: "PUT"
  });
  loadTasks();
};

    // delete button
    const btn = document.createElement("button");
    btn.textContent = "Delete";

    btn.onclick = async () => {
      await fetch(API_URL + "/" + task.id, {
        method: "DELETE"
      });
      loadTasks();
    };

    li.appendChild(span);
    li.appendChild(btn);

    list.appendChild(li);
  });
}

// 🔹 Add task
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const text = input.value;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text })
  });

  input.value = "";
  loadTasks();
});

// 🔹 First load
loadTasks();