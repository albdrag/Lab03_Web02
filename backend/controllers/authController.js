const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET;

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Credenciales inválidas' });

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '3h' });

  res.json({ message: 'Login exitoso', token });
};

// (opcional) Crear usuario inicial
exports.createInitialUser = async () => {
  const email = 'admin@example.com';
  const password = 'admin123';

  const exists = await User.findOne({ email });
  if (!exists) {
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashed });
    console.log(`✅ Usuario creado: ${email} / ${password}`);
  }
};
