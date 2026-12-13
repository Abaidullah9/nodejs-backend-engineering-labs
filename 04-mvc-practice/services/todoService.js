const mongoose = require('mongoose');
const Todo = require('../models/todo');
const Category = require('../models/category');
const createError = (msg, code) => Object.assign(new Error(msg), { statusCode: code });

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const resolveCategoryId = async ({ categoryId, category }) => {
  if (categoryId) {
    if (!isValidObjectId(categoryId)) {
      throw createError('Invalid category id', 400);
    }

    const categoryDoc = await Category.findById(categoryId);
    if (!categoryDoc) {
      throw createError('Category not found', 404);
    }

    return categoryDoc._id;
  }

  if (category) {
    const categoryDoc = await Category.findOne({ name: category.trim() });
    if (!categoryDoc) {
      throw createError('Category not found', 404);
    }

    return categoryDoc._id;
  }

  throw createError('Category is required', 400);
};

const buildListQuery = async (userId, query) => {
  const filter = { userId };

  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: 'i' } },
      { description: { $regex: query.search, $options: 'i' } },
    ];
  }

  if (query.categoryId) {
    if (!isValidObjectId(query.categoryId)) {
      throw createError('Invalid category id', 400);
    }
    filter.categoryId = query.categoryId;
  } else if (query.category) {
    const categoryDoc = await Category.findOne({ name: query.category.trim() });
    if (!categoryDoc) {
      return { filter: { ...filter, _id: null }, page: 1, limit: 10, sort: { dueDate: 1 } };
    }
    filter.categoryId = categoryDoc._id;
  }

  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const sortOrder = String(query.sort || 'asc').toLowerCase() === 'desc' ? -1 : 1;

  return {
    filter,
    page,
    limit,
    sort: { dueDate: sortOrder },
  };
};

const getAllTodos = async (userId, query = {}) => {
  const { filter, page, limit, sort } = await buildListQuery(userId, query);
  const total = await Todo.countDocuments(filter);
  const todos = await Todo.find(filter)
    .populate('categoryId', 'name description')
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit);

  return {
    data: todos,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
};

const getTodoById = async (id, userId) => {
  if (!isValidObjectId(id)) {
    throw createError('Invalid todo id', 400);
  }

  return Todo.findOne({ _id: id, userId }).populate('categoryId', 'name description');
};

const createTodo = async (userData, userId) => {
  const newTodo = {
    userId,
    title: userData.title,
    description: userData.description,
    dueDate: userData.dueDate,
    status: userData.status,
    categoryId: await resolveCategoryId(userData),
  };

  return Todo.create(newTodo);
};

const updateTodo = async (id, userData, userId) => {
  if (!isValidObjectId(id)) {
    throw createError('Invalid todo id', 400);
  }

  const updates = {
    ...userData,
  };

  if (userData.categoryId || userData.category) {
    updates.categoryId = await resolveCategoryId(userData);
  }

  delete updates.category;

  return Todo.findOneAndUpdate({ _id: id, userId }, updates, { new: true, runValidators: true })
    .populate('categoryId', 'name description');
};

const deleteTodo = async (id, userId) => {
  if (!isValidObjectId(id)) {
    throw createError('Invalid todo id', 400);
  }

  return Todo.findOneAndDelete({ _id: id, userId });
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
