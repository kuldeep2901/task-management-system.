const { verifyToken } = require('../config/jwt');

function authRequired(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Missing/invalid Authorization header' });
    }

    const token = header.split(' ')[1];
    const decoded = verifyToken(token);

    // decoded expected: { userId, email }
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized: invalid or expired token' });
  }
}

module.exports = { authRequired };

