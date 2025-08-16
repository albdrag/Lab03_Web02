const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  categoryID: { type: String, required: true, unique: true },
  categoryName: { type: String, required: true },
  description: { type: String },
  image: { type: Buffer },   // Para almacenar la imagen en binario
  mime: { type: String }     // Tipo de la imagen (ej: image/png)
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);
