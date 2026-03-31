const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

async function handleResponse(response) {
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) {
    const message = data.error || 'Something went wrong';
    throw new Error(message);
  }
  return data;
}

export async function fetchTasks() {
  const response = await fetch(`${API_BASE}/tasks`);
  return handleResponse(response);
}

export async function fetchTaskById(id) {
  const response = await fetch(`${API_BASE}/tasks/${id}`);
  return handleResponse(response);
}

export async function createTask(task) {
  const response = await fetch(`${API_BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  return handleResponse(response);
}

export async function updateTask(id, data) {
  const response = await fetch(`${API_BASE}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function updateTaskStatus(id, status) {
  const response = await fetch(`${API_BASE}/tasks/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  return handleResponse(response);
}

export async function deleteTask(id) {
  const response = await fetch(`${API_BASE}/tasks/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
