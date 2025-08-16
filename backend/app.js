require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');

// 👇 NUEVOS imports
const authRoutes = require('./routes/authRoutes');
const verifyToken = require('./middlewares/verifyToken');
const { createInitialUser } = require('./controllers/authController');

const categoryRoutes = require('./routes/categoryRoutes'); // se mantiene

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware global
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas públicas
app.use('/api/auth', authRoutes);

// Rutas protegidas
app.use('/api/categories', verifyToken, categoryRoutes);

// Conexión a MongoDB y arranque del servidor
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(async () => {
    console.log('✅ Conectado a MongoDB');

    // Crear usuario inicial cuando el backend arranca
    await createInitialUser();

    app.listen(PORT, () =>
      console.log(`🚀 Servidor en http://localhost:${PORT}`)
    );
  })
  .catch(err => console.error('❌ Error en MongoDB:', err));
