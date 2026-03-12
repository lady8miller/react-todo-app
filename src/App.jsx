import { useState, useEffect } from "react";
import "./App.css";
import TaskItem from "./components/TaskItem";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

function App() {

  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  const [taskInput, setTaskInput] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!taskInput.trim()) return;

    setTasks([
      {
        id: Date.now(),
        text: taskInput,
        completed: false
      },
      ...tasks
    ]);

    setTaskInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const addRandomTask = async () => {
    const niceTasks = [
      "Go for a walk",
      "Feed the cat",
      "Read a book",
      "Do homework",
      "Drink water",
      "Call a friend",
      "Clean your room",
      "Practice coding",
      "Write in journal",
      "Study English"
    ];

    try {
      const randomId = Math.floor(Math.random() * 200) + 1;

      const res = await fetch(`${API_URL}/${randomId}`);
      const data = await res.json();

      const randomTitle =
        niceTasks[Math.floor(Math.random() * niceTasks.length)];

      setTasks([
        {
          id: data.id + Date.now(),
          text: randomTitle,
          completed: false
        },
        ...tasks
      ]);

    } catch (err) {
      console.error(err);
    }
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <main className="page">
      <div className="card">

        <header className="header">
          <h1>Task Manager</h1>
          <p className="subtitle">Organize your day, one task at a time</p>
        </header>

        <section className="todo-card">

          <div className="input-row">
            <input
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="What needs to be done?"
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />

            <button className="add-btn" onClick={addTask}>
              + Add
            </button>
          </div>

          <div className="input-row">
            <button
              className="add-btn"
              style={{ background: "#5b21b6" }}
              onClick={addRandomTask}
            >
              + Random
            </button>
          </div>

          <div className="filters-row">

            <div className="filters">

              <button
                className={`filter ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All
              </button>

              <button
                className={`filter ${filter === "active" ? "active" : ""}`}
                onClick={() => setFilter("active")}
              >
                Active
              </button>

              <button
                className={`filter ${filter === "completed" ? "active" : ""}`}
                onClick={() => setFilter("completed")}
              >
                Completed
              </button>

            </div>

            <div className="counter">
              {tasks.filter(t => t.completed).length} of {tasks.length} tasks
            </div>

          </div>

          <ul className="tasks-list">

            {filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            ))}

          </ul>

          {tasks.length === 0 && (
            <div className="empty">
              <p>No tasks yet. Add one to get started!</p>
            </div>
          )}

        </section>
      </div>
    </main>
  );
}

export default App;
