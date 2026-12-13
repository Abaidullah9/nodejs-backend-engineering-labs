const mongoose = require('mongoose');
const Category = require('../models/category');
const Todo = require('../models/todo');
const createError = (msg, code) => Object.assign(new Error(msg), { statusCode: code });

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const getCategories = async () => Category.find().sort({ name: 1 });

const getCategoryById = async (id) => {
  if (!isValidObjectId(id)) {
    throw createError('Invalid category id', 400);
  }

  return Category.findById(id);
};

const createCategory = async ({ name, description }) => {
  const normalizedName = name.trim();
  const existingCategory = await Category.findOne({ name: normalizedName });

  if (existingCategory) {
    throw createError('Category already exists', 409);
  }

  return Category.create({ name: normalizedName, description });
};

const updateCategory = async (id, data) => {
  if (!isValidObjectId(id)) {
    throw createError('Invalid category id', 400);
  }

  if (data.name) {
    const duplicate = await Category.findOne({ name: data.name.trim(), _id: { $ne: id } });
    if (duplicate) {
      throw createError('Category already exists', 409);
    }
  }

  return Category.findByIdAndUpdate(
    id,
    {
      ...data,
      ...(data.name ? { name: data.name.trim() } : {}),
    },
    { new: true, runValidators: true },
  );
};

const deleteCategory = async (id) => {
  if (!isValidObjectId(id)) {
    throw createError('Invalid category id', 400);
  }

  const linkedTodo = await Todo.findOne({ categoryId: id });

  if (linkedTodo) {
    throw createError('Category is in use by one or more todos', 409);
  }

  return Category.findByIdAndDelete(id);
};

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};