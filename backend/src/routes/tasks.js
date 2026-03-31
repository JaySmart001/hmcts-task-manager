const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const {
  validateCreateTask,
  validateUpdateStatus,
  validateUpdateTask,
  validateIdParam,
} = require('../middleware/validation');

router.post('/', validateCreateTask, taskController.createTask);
router.get('/', taskController.getAllTasks);
router.get('/:id', validateIdParam, taskController.getTaskById);
router.put('/:id', validateUpdateTask, taskController.updateTask);
router.patch('/:id/status', validateUpdateStatus, taskController.updateTaskStatus);
router.delete('/:id', validateIdParam, taskController.deleteTask);

module.exports = router;
