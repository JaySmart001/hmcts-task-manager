const Task = require('../models/task');

/**
 * POST /api/tasks
 * Create a new task.
 */
function createTask(req, res) {
  try {
    const { title, description, status, due_date } = req.body;
    const task = Task.create({ title, description, status, due_date });
    return res.status(201).json(task);
  } catch (err) {
    console.error('Error creating task:', err.message);
    return res.status(500).json({ error: 'Failed to create task' });
  }
}

/**
 * GET /api/tasks
 * Retrieve all tasks.
 */
function getAllTasks(req, res) {
  try {
    const tasks = Task.findAll();
    return res.json(tasks);
  } catch (err) {
    console.error('Error fetching tasks:', err.message);
    return res.status(500).json({ error: 'Failed to retrieve tasks' });
  }
}

/**
 * GET /api/tasks/:id
 * Retrieve a single task by its ID.
 */
function getTaskById(req, res) {
  try {
    const task = Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.json(task);
  } catch (err) {
    console.error('Error fetching task:', err.message);
    return res.status(500).json({ error: 'Failed to retrieve task' });
  }
}

/**
 * PATCH /api/tasks/:id/status
 * Update only the status of a task.
 */
function updateTaskStatus(req, res) {
  try {
    const task = Task.updateStatus(req.params.id, req.body.status);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.json(task);
  } catch (err) {
    console.error('Error updating task status:', err.message);
    return res.status(500).json({ error: 'Failed to update task status' });
  }
}

/**
 * PUT /api/tasks/:id
 * Update any fields on a task.
 */
function updateTask(req, res) {
  try {
    const task = Task.update(req.params.id, req.body);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.json(task);
  } catch (err) {
    console.error('Error updating task:', err.message);
    return res.status(500).json({ error: 'Failed to update task' });
  }
}

/**
 * DELETE /api/tasks/:id
 * Delete a task by its ID.
 */
function deleteTask(req, res) {
  try {
    const deleted = Task.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.status(204).send();
  } catch (err) {
    console.error('Error deleting task:', err.message);
    return res.status(500).json({ error: 'Failed to delete task' });
  }
}

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTaskStatus,
  updateTask,
  deleteTask,
};
