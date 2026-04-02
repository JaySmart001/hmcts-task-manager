import React, { useState, useEffect } from "react";

const EMPTY_FORM = {
  title: "",
  description: "",
  status: "TODO",
  due_date: "",
};

export default function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "TODO",
        due_date: editingTask.due_date ? editingTask.due_date.slice(0, 16) : "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingTask]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.due_date) return;

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      status: form.status,
      due_date: new Date(form.due_date).toISOString(),
    };

    onSubmit(payload);
    if (!editingTask) setForm(EMPTY_FORM);
  }

  return (
    <div className="task-form">
      <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Review case file 12345"
              required
              maxLength={200}
            />
          </div>
          <div className="form-group" style={{ maxWidth: 180 }}>
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Optional task details..."
              maxLength={2000}
              rows={2}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group" style={{ maxWidth: 280 }}>
            <label htmlFor="due_date">Due Date *</label>
            <input
              id="due_date"
              name="due_date"
              type="datetime-local"
              value={form.due_date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingTask ? "Save Changes" : "Create Task"}
          </button>
          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
