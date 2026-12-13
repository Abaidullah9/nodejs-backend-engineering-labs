const todo = require("../models/todo");
const getAllTodos = async (userId) => {
  try {
    const todos = await todo.find({ userId });
    return todos;
  } catch (err) {
    throw new Error(err.message);
  }
};
const getTodoById = async (id, userId) => {
  try {
    const todoItem = await todo.findOne({ _id: id, userId });
    return todoItem;
  } catch (err) {
    throw new Error(err.message);
  }
};
const createTodo = async (userData, userId) => {
  try {
    const newTodo = {
      userId,
      title: userData.title,
      description: userData.description,
      dueDate: userData.dueDate,
      category: userData.category,
      status: userData.status,
    };
    return await todo.create(newTodo);
  } catch (err) {
    throw new Error(err.message);
  }
};
const updateTodo = async (id, userData, userId) => {
  try {
    const updatedTodo = await todo.findOneAndUpdate({ _id: id, userId }, userData, { new: true });
    return updatedTodo;
  } catch (err) {
    throw new Error(err.message);
  }
};
const deleteTodo = async (id, userId) => {
  try {
    const deletedTodo = await todo.findOneAndDelete({ _id: id, userId });
    return deletedTodo;
  } catch (err) {
    throw new Error(err.message);
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
