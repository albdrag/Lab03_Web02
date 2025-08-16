require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');

const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('✅ Conectado a MongoDB para inicializar categorías');

    const categories = [
      {
        categoryID: '1',
        categoryName: 'Tecnología',
        description: 'Productos tecnológicos',
      },
      {
        categoryID: '2',
        categoryName: 'Hogar',
        description: 'Artículos para el hogar',
      },
      {
        categoryID: '3',
        categoryName: 'Ropa',
        description: 'Prendas de vestir',
      }
    ];

    // Limpiar colección y agregar nuevas categorías
    await Category.deleteMany({});
    await Category.insertMany(categories);

    console.log('✅ Categorías inicializadas');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('❌ Error:', err);
  });
