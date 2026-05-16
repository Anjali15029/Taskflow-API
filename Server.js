const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

let tasks = [];

// ROOT route
app.get("/", (req, res) => {
  res.send("Server working");
});

// TASK route
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
// POST - add task
app.post("/api/tasks", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text required" });
  }

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});
// UPDATE task (complete/uncomplete)
app.put("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.map(task => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed
      };
    }
    return task;
  });

  res.json({ message: "Updated" });
});
// DELETE task
app.delete("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(task => task.id !== id);

  res.json({ message: "Task deleted" });
});