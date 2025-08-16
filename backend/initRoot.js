// backend/initRoot.js
const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const createRoot = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const existing = await User.findOne({ role: 'Root' });
    if (existing) {
      console.log('Usuario Root ya existe');
      process.exit(0);
    }

    const root = new User({
      username: 'root',
      password: 'root1234', // Cambiar después
      role: 'Root'
    });

    await root.save();
    console.log('Usuario Root creado con éxito');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

createRoot();
