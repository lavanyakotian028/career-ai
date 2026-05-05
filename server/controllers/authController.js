import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// ── Helper: sign JWT ─────────────────────────────────
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// ── Helper: send token response ──────────────────────
const sendTokenResponse = (res, statusCode, user, token) => {
  res.status(statusCode).json({
    success: true,
    token,
    user: {
      id:    user._id,
      name:  user.name,
      email: user.email,
    },
  });
};

// ── Helper: validate email format ────────────────────
const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// ── Helper: validate password strength ───────────────
const isStrongPassword = (password) =>
  /(?=.*[a-zA-Z])(?=.*[0-9])/.test(password);


/* ════════════════════════════════════════════════════
   SIGNUP
════════════════════════════════════════════════════ */
export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check all fields present
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // 2. Name length
    if (name.trim().length < 2) {
      return res.status(400).json({ message: 'Name must be at least 2 characters' });
    }

    // 3. Email format
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    // 4. Password length
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // 5. Password strength
    if (!isStrongPassword(password)) {
      return res.status(400).json({ message: 'Password must contain at least one letter and one number' });
    }

    // 6. Check duplicate email (case-insensitive)
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // 7. Create user
    const user = await User.create({
      name:     name.trim(),
      email:    email.toLowerCase(),
      password,
    });

    const token = signToken(user._id);
    sendTokenResponse(res, 201, user, token);

  } catch (err) {
    // Handle mongoose duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Email already in use' });
    }
    next(err);
  }
};


/* ════════════════════════════════════════════════════
   LOGIN
════════════════════════════════════════════════════ */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Check fields present
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // 2. Email format
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    // 3. Find user — always lowercase email
    const user = await User.findOne({ email: email.toLowerCase() });

    // 4. Check user exists AND password matches
    //    (combined into one message to prevent email enumeration)
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(user._id);
    sendTokenResponse(res, 200, user, token);

  } catch (err) {
    next(err);
  }
};


/* ════════════════════════════════════════════════════
   GET ME  (protected route)
════════════════════════════════════════════════════ */
export const getMe = async (req, res, next) => {
  try {
    // req.user is set by the protect middleware
    res.json({
      success: true,
      user: {
        id:        req.user._id,
        name:      req.user.name,
        email:     req.user.email,
        createdAt: req.user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};


/* ════════════════════════════════════════════════════
   CHANGE PASSWORD  (protected route)
════════════════════════════════════════════════════ */
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Both current and new password are required' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({ message: 'New password must contain at least one letter and one number' });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({ message: 'New password must be different from current password' });
    }

    // Fetch user WITH password field (it's excluded by default)
    const user = await User.findById(req.user._id).select('+password');

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save(); // triggers bcrypt hash in pre-save hook

    res.json({ success: true, message: 'Password updated successfully' });

  } catch (err) {
    next(err);
  }
};