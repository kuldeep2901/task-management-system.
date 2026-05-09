const bcrypt = require('bcryptjs');

const User = require('../models/User.model');
const { signToken } = require('../config/jwt');
const { registerSchema, loginSchema } = require('../validators/auth.validators');

function toValidationError(zodError) {
  return {
    statusCode: 400,
    message: 'Validation failed',
    details: zodError.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
  };
}

async function register(req, res, next) {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(toValidationError(parsed.error));

    const { name, email, password } = parsed.data;

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already in use' });

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const user = await User.create({ name, email, passwordHash });

    const token = signToken({ userId: user._id.toString(), email: user.email });

    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    // If Mongo unique index races, convert to 409.
    if (err && err.code === 11000) return res.status(409).json({ message: 'Email already in use' });
    next(err);
  }
}


async function login(req, res, next) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(toValidationError(parsed.error));

    const { email, password } = parsed.data;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken({ userId: user._id.toString(), email: user.email });

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };

