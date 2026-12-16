
import { useEffect, useState } from "react";
import { taskAPI } from "../services/api";

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      setError("");
      const data = await taskAPI.getAll();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const newTask = await taskAPI.create(title.trim());
      setTasks((current) => [...current, newTask]);
      setTitle("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleTask(task) {
    try {
      const updated = await taskAPI.update(task.id, {
        completed: !task.completed,
      });
      setTasks((current) =>
        current.map((item) => item.id === task.id ? updated : item)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveEdit(id) {
    if (!editingTitle.trim()) return;

    try {
      const updated = await taskAPI.update(id, {
        title: editingTitle.trim(),
      });
      setTasks((current) =>
        current.map((item) => item.id === id ? updated : item)
      );
      setEditingId(null);
      setEditingTitle("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(id) {
    try {
      await taskAPI.delete(id);
      setTasks((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="task-manager" id="tasks">
      <div className="section-heading">
        <span>YOUR WORKSPACE</span>
        <h2>Manage your tasks.</h2>
        <p>Everything you need to stay on top of your work.</p>
      </div>

      <div className="task-panel">
        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="empty-message">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty-message">No tasks yet. Add your first task!</p>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-item" key={task.id}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task)}
                />

                {editingId === task.id ? (
                  <input
                    className="edit-input"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(task.id);
                    }}
                    autoFocus
                  />
                ) : (
                  <span className={task.completed ? "task-done" : ""}>
                    {task.title}
                  </span>
                )}

                <div className="task-actions">
                  {editingId === task.id ? (
                    <button
                      className="save-button"
                      onClick={() => saveEdit(task.id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      className="edit-button"
                      onClick={() => {
                        setEditingId(task.id);
                        setEditingTitle(task.title);
                      }}
                    >
                      Edit
                    </button>
                  )}

                  <button
                    className="delete-button"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default TaskManager;
