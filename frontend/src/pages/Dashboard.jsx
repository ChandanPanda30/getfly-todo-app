import { useEffect, useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();
  const activeList = searchParams.get("view") === "my" ? "my" : "all";
  const [search, setSearch] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");

  const [selectedTask, setSelectedTask] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/tasks", {
        params: { search, sort: "dueDate" },
      });

      setTasks(
        Array.isArray(response.data)
          ? response.data
          : response.data.tasks || [],
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(fetchTasks, 300);
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  const isOverdue = (task) =>
    !task.completed && new Date(task.dueDate) < new Date();

  const filteredTasks =
    activeList === "my" ? tasks.filter((task) => !task.completed) : tasks;

  const listInfo = {
    all: {
      title: "Tasks",
      subtitle: "All your tasks in one place",
      icon: "☷",
    },
    my: {
      title: "My Tasks",
      subtitle: "Tasks that still need your attention",
      icon: "▤",
    },
  };

  const openTask = (task) => {
    setSelectedTask(task);

    const date = new Date(task.dueDate);
    const formattedDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .slice(0, 16);

    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      dueDate: formattedDate,
    });
  };

  const addTask = async (e) => {
    e.preventDefault();

    if (!newTitle.trim()) return;

    try {
      await API.post("/tasks", {
        title: newTitle.trim(),
        description: "",
        priority: newPriority,
        dueDate: new Date(Date.now() + 86400000).toISOString(),
      });

      setNewTitle("");
      setNewPriority("Medium");
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add task.");
    }
  };

  const toggleTask = async (id) => {
    try {
      await API.patch(`/tasks/${id}/toggle`);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task.");
    }
  };

  const saveTask = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/tasks/${selectedTask._id}`, {
        ...form,
        dueDate: new Date(form.dueDate).toISOString(),
      });

      setSelectedTask(null);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await API.delete(`/tasks/${id}`);
      setSelectedTask(null);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString([], {
      day: "numeric",
      month: "short",
    });

  return (
    <main className="main-content todo-layout">
      <section className="todo-main">
        <header className="todo-heading">
          <div>
            <p className="eyebrow">MY WORKSPACE</p>
            <h1>
              {listInfo[activeList].icon} {listInfo[activeList].title}
            </h1>
            <p className="muted">{listInfo[activeList].subtitle}</p>
          </div>

          <input
            className="todo-search"
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </header>

        {error && <div className="error-message">{error}</div>}

        <form className="todo-add-box" onSubmit={addTask}>
          <span>＋</span>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Add a task"
          />
          <select
            aria-label="New task priority"
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <button type="submit" disabled={!newTitle.trim()}>
            Add
          </button>
        </form>

        {loading ? (
          <p className="muted">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <div className="todo-empty">
            <div>✓</div>
            <h2>All caught up!</h2>
            <p>Nothing here right now. Enjoy the breathing room.</p>
          </div>
        ) : (
          <div className="todo-task-list">
            {filteredTasks.map((task) => (
              <div
                className={`todo-task-row ${task.completed ? "completed-row" : ""}`}
                key={task._id}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  aria-label={`${task.completed ? "Reopen" : "Complete"} ${task.title}`}
                  onChange={() => toggleTask(task._id)}
                />
                <button
                  className={`todo-task-title ${task.completed ? "done" : ""}`}
                  onClick={() => openTask(task)}
                >
                  {task.title}
                </button>

                <div className="todo-task-meta">
                  <span
                    className={`todo-priority ${task.priority.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>

                  <span className={isOverdue(task) ? "overdue-date" : ""}>
                    {formatDate(task.dueDate)}
                  </span>
                </div>

                <button
                  className="todo-star"
                  title="Edit task"
                  onClick={() => openTask(task)}
                >
                  ⋯
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {selectedTask && (
        <div
          className="todo-detail-overlay"
          onClick={() => setSelectedTask(null)}
        >
          <form
            className="todo-detail-panel"
            onSubmit={saveTask}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="todo-detail-header">
              <h2>Task details</h2>
              <button type="button" onClick={() => setSelectedTask(null)}>
                ×
              </button>
            </div>

            <label>Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <label>Notes</label>
            <textarea
              rows="5"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Add details..."
            />

            <label>Priority</label>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <label>Due date</label>
            <input
              type="datetime-local"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              required
            />

            <button className="primary-button" type="submit">
              Save changes
            </button>

            <button
              type="button"
              className="delete-action"
              onClick={() => deleteTask(selectedTask._id)}
            >
              Delete task
            </button>
          </form>
        </div>
      )}
    </main>
  );
}

export default Dashboard;
