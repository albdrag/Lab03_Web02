// index.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const session = require('cookie-session');
const timeout = require('connect-timeout');
const mongoose = require('mongoose');
require('dotenv').config();

const categoryRoutes = require('./routes/categoryRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de seguridad y control
app.use(cors()); // CORS básico
app.use(helmet()); // Seguridad HTTP headers
app.use(express.json({ limit: '2mb' })); // Limita tamaño del payload
app.use(express.urlencoded({ extended: true, limit: '2mb' })); // Para formularios
app.use(session({
  name: 'session',
  keys: [process.env.SESSION_SECRET || 'secret123'],
  maxAge: 24 * 60 * 60 * 1000 // 24 horas
}));
app.use(timeout('15s')); // timeout de request
app.use((req, res, next) => { // keep-alive
  res.setHeader('Connection', 'keep-alive');
  next();
});

// Rutas
app.use('/api/categories', categoryRoutes);

// Ruta base de prueba
app.get('/', (req, res) => {
  res.send('Backend Web 2 funcionando 🚀');
});

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Conectado a MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Error al conectar a MongoDB:', err.message);
    process.exit(1);
  });
