const Category = require('../models/Category');

// Obtener todas las categorías
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find(); // trae todo desde Mongo
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener categorías' });
  }
};

// Obtener categoría por ID
const getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener categoría' });
  }
};

// Crear categoría
const createCategory = async (req, res) => {
  try {
    const { categoryID, categoryName, description } = req.body;
    let image, mime;

    if (req.file) {
      image = req.file.buffer;
      mime = req.file.mimetype;
    }

    const newCategory = new Category({ categoryID, categoryName, description, image, mime });
    await newCategory.save();

    res.status(201).json(newCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear categoría' });
  }
};

// Actualizar categoría
const updateCategory = async (req, res) => {
  try {
    const { categoryID, categoryName, description } = req.body;
    const updateData = { categoryID, categoryName, description };

    if (req.file) {
      updateData.image = req.file.buffer;
      updateData.mime = req.file.mimetype;
    }

    const updated = await Category.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar categoría' });
  }
};

// Eliminar categoría
const deleteCategory = async (req, res) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json({ message: 'Categoría eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar categoría' });
  }
};

module.exports = {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,

};
