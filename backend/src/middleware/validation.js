const { body, param, validationResult } = require('express-validator');
const Task = require('../models/task');

/**
 * Return a middleware that checks for express-validator errors
 * and responds with 400 if any are found.
 */
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
}

const validateCreateTask = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title must not exceed 200 characters'),
  body('description')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),
  body('status')
    .optional()
    .isIn(Task.VALID_STATUSES)
    .withMessage(`Status must be one of: ${Task.VALID_STATUSES.join(', ')}`),
  body('due_date')
    .notEmpty()
    .withMessage('Due date is required')
    .isISO8601()
    .withMessage('Due date must be a valid ISO 8601 date'),
  handleValidationErrors,
];

const validateUpdateStatus = [
  param('id').isUUID().withMessage('Task ID must be a valid UUID'),
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(Task.VALID_STATUSES)
    .withMessage(`Status must be one of: ${Task.VALID_STATUSES.join(', ')}`),
  handleValidationErrors,
];

const validateUpdateTask = [
  param('id').isUUID().withMessage('Task ID must be a valid UUID'),
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 200 })
    .withMessage('Title must not exceed 200 characters'),
  body('description')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),
  body('status')
    .optional()
    .isIn(Task.VALID_STATUSES)
    .withMessage(`Status must be one of: ${Task.VALID_STATUSES.join(', ')}`),
  body('due_date')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid ISO 8601 date'),
  handleValidationErrors,
];

const validateIdParam = [
  param('id').isUUID().withMessage('Task ID must be a valid UUID'),
  handleValidationErrors,
];

module.exports = {
  validateCreateTask,
  validateUpdateStatus,
  validateUpdateTask,
  validateIdParam,
  handleValidationErrors,
};
