import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { fetchTasks, createTask, updateTask, deleteTask, completeTask } from '../api/tasks.api';
import { clearStoredToken, getStoredToken } from '../hooks/useAuth';

function formatDateInput(d) {
  if (!d) return '';
  const dt = new Date(d);
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export default function TasksPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState('all');
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    description: '',
    dueDate: '',
  });

  const [editingId, setEditingId] = useState(null);

  const token = useMemo(() => getStoredToken(), []);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    // ensure auth header
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  }, [token, navigate]);

  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  async function loadTasks() {
    setError('');
    setLoading(true);
    try {
      const data = await fetchTasks({ status });
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }

  async function onCreateOrUpdate(e) {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : undefined,
      };

      if (!editingId) {
        await createTask(payload);
      } else {
        await updateTask({
          id: editingId,
          payload,
        });
      }

      setForm({ title: '', description: '', dueDate: '' });
      setEditingId(null);
      loadTasks();
    } catch (err) {
      setError(err?.response?.data?.message || 'Operation failed');
    }
  }

  async function onEdit(task) {
    setError('');
    setEditingId(task._id);
    setForm({
      title: task.title || '',
      description: task.description || '',
      dueDate: formatDateInput(task.dueDate),
    });
  }

  async function onDelete(id) {
    setError('');
    try {
      await deleteTask(id);
      if (editingId === id) {
        setEditingId(null);
        setForm({ title: '', description: '', dueDate: '' });
      }
      loadTasks();
    } catch (err) {
      setError(err?.response?.data?.message || 'Delete failed');
    }
  }

  async function onComplete(id) {
    setError('');
    try {
      await completeTask(id);
      loadTasks();
    } catch (err) {
      setError(err?.response?.data?.message || 'Update failed');
    }
  }

  function onLogout() {
    clearStoredToken();
    delete api.defaults.headers.common.Authorization;
    navigate('/login');
  }

  return (
    <div className="wrap">
      <header className="header">
        <div>
          <h1>Task Manager</h1>
          <p className="muted">Create, update, complete, and filter your tasks.</p>
        </div>
        <button className="ghost" onClick={onLogout} type="button">
          Logout
        </button>
      </header>

      <section className="grid">
        <div className="card">
          <h2>{editingId ? 'Edit Task' : 'Add New Task'}</h2>
          {error && <div className="error">{error}</div>}

          <form onSubmit={onCreateOrUpdate} className="form">
            <label>
              Title
              <input
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                maxLength={200}
                required
              />
            </label>

            <label>
              Description
              <textarea
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                maxLength={1000}
                rows={3}
              />
            </label>

            <label>
              Due Date (optional)
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
              />
            </label>

            <div className="row">
              <button disabled={loading} type="submit">
                {editingId ? 'Update' : 'Add'}
              </button>
              {editingId && (
                <button
                  className="ghost"
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({ title: '', description: '', dueDate: '' });
                    setError('');
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card">
          <div className="row space">
            <h2>Your Tasks</h2>
            <div className="filters">
              <label className="inline">
                <span className="muted">Filter:</span>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </label>
            </div>
          </div>

          {loading ? (
            <p className="muted">Loading...</p>
          ) : tasks.length === 0 ? (
            <p className="muted">No tasks found.</p>
          ) : (
            <ul className="list">
              {tasks.map((t) => (
                <li key={t._id} className="task">
                  <div className="task-main">
                    <div className="task-title">
                      <strong className={t.isCompleted ? 'strike' : ''}>{t.title}</strong>
                      <span className={`badge ${t.isCompleted ? 'done' : 'todo'}`}>
                        {t.isCompleted ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                    {t.description && <p className="task-desc">{t.description}</p>}
                    <div className="task-meta">
                      {t.dueDate ? (
                        <span className="muted">Due: {new Date(t.dueDate).toLocaleDateString()}</span>
                      ) : (
                        <span className="muted">No due date</span>
                      )}
                      <span className="muted">•</span>
                      <span className="muted">Created: {new Date(t.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="task-actions">
                    {!t.isCompleted && (
                      <button type="button" className="primary" onClick={() => onComplete(t._id)}>
                        Complete
                      </button>
                    )}
                    <button type="button" onClick={() => onEdit(t)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => onDelete(t._id)}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

