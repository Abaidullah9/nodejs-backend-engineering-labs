const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  updateTodoStatus,
  deleteTodo,
} = require('../controllers/todoController');

router.use(protect);
router.get('/', getTodos);
router.get('/:id', getTodoById);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.patch('/:id/status', updateTodoStatus);
router.delete('/:id', deleteTodo);

module.exports = router;