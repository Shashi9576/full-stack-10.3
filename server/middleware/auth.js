const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'supersecret';
module.exports = function(req, res, next) {
  const auth = req.headers.authorization || '';
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ message: 'Missing token' });
  try {
    const decoded = jwt.verify(parts[1], SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
