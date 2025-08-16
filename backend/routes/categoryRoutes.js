const express = require('express');
const multer = require('multer');
const { body } = require('express-validator');
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const auth = require('../middleware/auth'); // <-- Importar middleware

const router = express.Router();
const upload = multer(); // almacenamiento en memoria

// 📌 Obtener todas las categorías (cualquiera puede ver)
router.get('/', getCategories);

// 📌 Obtener una categoría por ID (cualquiera puede ver)
router.get('/:id', getCategory);

// 📌 Crear categoría (solo Root y Admin)
router.post(
  '/',
  auth(['Root', 'Admin']),
  upload.single('image'),
  [
    body('categoryID').notEmpty().withMessage('El ID de categoría es obligatorio'),
    body('categoryName').notEmpty().withMessage('El nombre de la categoría es obligatorio')
  ],
  createCategory
);

// 📌 Actualizar categoría (solo Root y Admin)
router.put('/:id', auth(['Root', 'Admin']), upload.single('image'), updateCategory);

// 📌 Eliminar categoría (solo Root)
router.delete('/:id', auth(['Root']), deleteCategory);

module.exports = router;
