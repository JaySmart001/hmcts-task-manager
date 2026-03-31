import React from 'react';

const STATUS_LABELS = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};

function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function isOverdue(isoString, status) {
  if (status === 'DONE') return false;
  return new Date(isoString) < new Date();
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const overdue = isOverdue(task.due_date, task.status);

  return (
    <div className={`task-card status-${task.status}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`status-badge ${task.status}`}>
          {STATUS_LABELS[task.status]}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span className={`task-due-date ${overdue ? 'overdue' : ''}`}>
          {overdue ? '⚠ Overdue — ' : 'Due: '}
          {formatDate(task.due_date)}
        </span>

        <div className="task-actions">
          {task.status === 'TODO' && (
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => onStatusChange(task.id, 'IN_PROGRESS')}
            >
              Start
            </button>
          )}
          {task.status === 'IN_PROGRESS' && (
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => onStatusChange(task.id, 'DONE')}
            >
              Complete
            </button>
          )}
          {task.status === 'DONE' && (
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => onStatusChange(task.id, 'TODO')}
            >
              Reopen
            </button>
          )}
          <button
            className="btn btn-sm btn-secondary"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
