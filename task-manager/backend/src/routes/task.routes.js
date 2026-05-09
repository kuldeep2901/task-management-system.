const express = require('express');
const router = express.Router();

const { authRequired } = require('../middlewares/auth.middleware');
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  markCompleted,
} = require('../controllers/task.controller');

router.use(authRequired);

router.post('/', createTask);
router.get('/', getTasks);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/:id/complete', markCompleted);

module.exports = router;

