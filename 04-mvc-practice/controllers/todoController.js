const todoService = require('../services/todoService');
const createError = (msg, code) => Object.assign(new Error(msg), { statusCode: code });

const getTodos = async (req, res, next) => {
  try {
    const todos = await todoService.getAllTodos(req.user.id, req.query);
    res.status(200).json(todos);
  } catch (error) {
    next(error);
  }
};

const getTodoById = async (req, res, next) => {
  try {
    const todo = await todoService.getTodoById(req.params.id, req.user.id);

    if (!todo) {
      throw createError('Todo not found', 404);
    }

    res.status(200).json(todo);
  } catch (error) {
    next(error);
  }
};

const createTodo = async (req, res, next) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title || !description || !dueDate) {
      throw createError('Title, description and due date are required', 400);
    }

    const createdTodo = await todoService.createTodo(req.body, req.user.id);
    res.status(201).json(createdTodo);
  } catch (error) {
    next(error);
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const updatedTodo = await todoService.updateTodo(req.params.id, req.body, req.user.id);

    if (!updatedTodo) {
      throw createError('Todo not found', 404);
    }

    res.status(200).json(updatedTodo);
  } catch (error) {
    next(error);
  }
};

const updateTodoStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!status) {
      throw createError('Status is required', 400);
    }

    const updatedTodo = await todoService.updateTodo(req.params.id, { status }, req.user.id);

    if (!updatedTodo) {
      throw createError('Todo not found', 404);
    }

    res.status(200).json(updatedTodo);
  } catch (error) {
    next(error);
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    const deletedTodo = await todoService.deleteTodo(req.params.id, req.user.id);

    if (!deletedTodo) {
      throw createError('Todo not found', 404);
    }

    res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  updateTodoStatus,
  deleteTodo,
};