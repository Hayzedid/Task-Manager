import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "./api";
import Modal from "./Modal";

const emptyForm = { title: "", description: "" };

function Notification({ notification, onClose }) {
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [notification, onClose]);

  if (!notification) return null;

  return (
    <div className={`notification ${notification.type}`}>
      {notification.message}
    </div>
  );
}

export default function App() {
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const [deleteConfirmTask, setDeleteConfirmTask] = useState(null);

  const completedCount = useMemo(
    () => tasks.filter((task) => task.status === "completed").length,
    [tasks],
  );
  const inProgressCount = useMemo(
    () => tasks.filter((task) => task.status === "in_progress").length,
    [tasks],
  );
  const todoCount = useMemo(
    () => tasks.filter((task) => task.status === "todo").length,
    [tasks],
  );

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      return;
    }

    apiRequest("/auth/me")
      .then(({ user: profile }) => {
        setUser(profile);
        return loadTasks();
      })
      .catch(() => {
        localStorage.removeItem("token");
      });
  }, []);

  const loadTasks = async () => {
    const { tasks: nextTasks } = await apiRequest("/tasks");
    setTasks(nextTasks);
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const endpoint = authMode === "login" ? "/auth/login" : "/auth/register";
      const payload =
        authMode === "login"
          ? { email: authForm.email, password: authForm.password }
          : authForm;

      const response = await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      localStorage.setItem("token", response.token);
      setUser(response.user);
      setAuthForm({ name: "", email: "", password: "" });
      showNotification(
        authMode === "login"
          ? "Logged in successfully"
          : "Account created successfully",
        "success",
      );
      await loadTasks();
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleTaskSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        await apiRequest(`/tasks/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });
        showNotification("Task updated successfully", "success");
      } else {
        await apiRequest("/tasks", {
          method: "POST",
          body: JSON.stringify(form),
        });
        showNotification("Task created successfully", "success");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadTasks();
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await apiRequest(`/tasks/${taskId}`, { method: "DELETE" });
      showNotification("Task deleted successfully", "success");
      await loadTasks();
    } catch (error) {
      showNotification(error.message, "error");
    }
  };

  const handleEditTask = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
    });
  };

  const handleLogout = async () => {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
    } catch (err) {
      // ignore
    } finally {
      localStorage.removeItem("token");
      setUser(null);
      setTasks([]);
      setEditingId(null);
      setForm(emptyForm);
      showNotification("Logged out", "success");
    }
  };

  if (!user) {
    return (
      <>
        <div className="auth-shell">
          <div className={`auth-card ${authMode === "login" ? "login" : ""}`}>
            <h1>
              {authMode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p>Sign in to manage your tasks securely.</p>

            <form onSubmit={handleAuthSubmit} className="form-grid">
              {authMode === "register" && (
                <input
                  type="text"
                  placeholder="Full name"
                  value={authForm.name}
                  onChange={(event) =>
                    setAuthForm({ ...authForm, name: event.target.value })
                  }
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={authForm.email}
                onChange={(event) =>
                  setAuthForm({ ...authForm, email: event.target.value })
                }
              />
              <input
                type="password"
                placeholder="Password"
                value={authForm.password}
                onChange={(event) =>
                  setAuthForm({ ...authForm, password: event.target.value })
                }
              />
              <div className="divider" />
              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading
                    ? "Please wait..."
                    : authMode === "login"
                      ? "Login"
                      : "Register"}
                </button>
              </div>
            </form>

            <p className="auth-toggle">
              {authMode === "login"
                ? "Need an account? "
                : "Already have an account? "}
              <button
                type="button"
                className="link-button inline"
                onClick={() =>
                  setAuthMode(authMode === "login" ? "register" : "login")
                }
              >
                {authMode === "login" ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
        <Notification
          notification={notification}
          onClose={() => setNotification(null)}
        />
      </>
    );
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <h1>Welcome, {user.name}</h1>
        </div>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setLogoutConfirm(true)}
        >
          Logout
        </button>
      </header>

      <section className="panel stats-panel">
        <div className="stats">
          <div className="stat-card stat-tasks">
            <div className="stat-value">{tasks.length}</div>
            <div className="stat-label">Tasks</div>
          </div>
          <div className="stat-card stat-completed">
            <div className="stat-value">{completedCount}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card stat-inprogress">
            <div className="stat-value">{inProgressCount}</div>
            <div className="stat-label">In progress</div>
          </div>
          <div className="stat-card stat-todo">
            <div className="stat-value">{todoCount}</div>
            <div className="stat-label">To do</div>
          </div>
        </div>
      </section>

      <main className="layout">
        <section className="panel">
          <h2>{editingId ? "Edit task" : "New task"}</h2>
          <form onSubmit={handleTaskSubmit} className="form-grid">
            <input
              type="text"
              placeholder="Task title"
              value={form.title}
              onChange={(event) =>
                setForm({ ...form, title: event.target.value })
              }
            />
            <textarea
              placeholder="Task details"
              value={form.description}
              onChange={(event) =>
                setForm({ ...form, description: event.target.value })
              }
              rows="4"
            />
            <label className="field-label">
              <span>Status</span>
              <select
                className="select"
                value={form.status || "todo"}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="todo">To do</option>
                <option value="in_progress">In progress</option>
                <option value="completed">Completed</option>
              </select>
            </label>
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : editingId ? "Update task" : "Add task"}
            </button>
            {editingId && (
              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel edit
              </button>
            )}
          </form>
        </section>

        <section className="panel">
          <div className="section-header">
            <h2>Your tasks</h2>
            <button
              type="button"
              className="secondary-button"
              onClick={loadTasks}
            >
              Refresh
            </button>
          </div>

          <div className="task-list">
            {tasks.map((task) => (
              <article
                key={task._id}
                className={`task-card ${task.status === "completed" ? "done" : ""} status-${task.status.replace(/_/g, "-")}`}
              >
                <div className="task-copy">
                  <span
                    className="checkbox"
                    aria-label={`Task status: ${task.status.replace("_", " ")}`}
                  >
                    {task.status === "completed"
                      ? "✓"
                      : task.status === "todo"
                        ? "..."
                        : "○"}
                  </span>
                  <div>
                    <h3>
                      {task.title}{" "}
                      <span
                        style={{ fontSize: 12, opacity: 0.8, marginLeft: 8 }}
                      >
                        [{task.status.replace("_", " ")}]
                      </span>
                    </h3>
                    <p>{task.description || "No description provided"}</p>
                  </div>
                </div>
                <div className="task-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => handleEditTask(task)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => setDeleteConfirmTask(task)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}

            {!tasks.length && (
              <p className="empty-state">No tasks yet. Add one above.</p>
            )}
          </div>
        </section>
      </main>
      <Modal
        open={logoutConfirm}
        title="Confirm logout"
        onCancel={() => setLogoutConfirm(false)}
        onConfirm={async () => {
          setLogoutConfirm(false);
          await handleLogout();
        }}
        confirmLabel="Logout"
      >
        <p>
          Are you sure you want to log out? You will need to log in again to
          access your tasks.
        </p>
      </Modal>
      <Modal
        open={Boolean(deleteConfirmTask)}
        title="Confirm delete task"
        onCancel={() => setDeleteConfirmTask(null)}
        onConfirm={async () => {
          if (!deleteConfirmTask) return;
          const taskId = deleteConfirmTask._id;
          setDeleteConfirmTask(null);
          await handleDeleteTask(taskId);
        }}
        confirmLabel="Delete task"
      >
        <p>
          Are you sure you want to delete{" "}
          <strong>{deleteConfirmTask?.title}</strong>? This action cannot be
          undone.
        </p>
      </Modal>
      <Notification
        notification={notification}
        onClose={() => setNotification(null)}
      />
    </div>
  );
}
