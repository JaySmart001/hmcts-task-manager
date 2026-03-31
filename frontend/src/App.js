import React, { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import {
  fetchTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} from './services/api';
import './App.css';

const FILTERS = ['ALL', 'TODO', 'IN_PROGRESS', 'DONE'];
const FILTER_LABELS = {
  ALL: 'All',
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleCreate(taskData) {
    try {
      await createTask(taskData);
      await loadTasks();
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdate(taskData) {
    try {
      await updateTask(editingTask.id, taskData);
      setEditingTask(null);
      await loadTasks();
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await updateTaskStatus(id, status);
      await loadTasks();
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await deleteTask(id);
      await loadTasks();
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredTasks =
    filter === 'ALL' ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="app">
      <header className="app-header">
        <div className="govuk-crest">HMCTS</div>
        <h1>Case Task Manager</h1>
      </header>

      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={() => setError(null)}>&times;</button>
        </div>
      )}

      <TaskForm
        onSubmit={editingTask ? handleUpdate : handleCreate}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {FILTER_LABELS[f]}
            {f !== 'ALL'
              ? ` (${tasks.filter((t) => t.status === f).length})`
              : ` (${tasks.length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>
            {filter === 'ALL'
              ? 'No tasks yet. Create one above to get started.'
              : `No tasks with status "${FILTER_LABELS[filter]}".`}
          </p>
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
