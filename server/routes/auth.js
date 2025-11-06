const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const SECRET = process.env.JWT_SECRET || 'supersecret';

// register
router.post('/register', async (req, res) => {
  const { username, password, name } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Missing fields' });
  const exists = await User.findOne({ username });
  if (exists) return res.status(400).json({ message: 'Username exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = new User({ username, passwordHash: hash, name });
  await user.save();
  res.status(201).json({ id: user._id, username: user.username, name: user.name });
});

// login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, username: user.username, name: user.name }, SECRET, { expiresIn: '8h' });
  res.json({ token, user: { id: user._id, username: user.username, name: user.name } });
});

module.exports = router;
