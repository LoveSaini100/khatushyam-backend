import express from 'express';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { ensureAdminInDB } from '../config/db.js';

const router = express.Router();

// @desc    Admin login
// @route   POST /api/admin/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const validUsername = process.env.ADMIN_USER;
  const validPassword = process.env.ADMIN_PASS;
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return res.status(500).json({ message: 'Server configuration error: JWT_SECRET missing' });
  }

  // Sync Admin in MongoDB
  await ensureAdminInDB();

  try {
    // Check against MongoDB Admin collection
    const adminDoc = await Admin.findOne({ username });
    if (adminDoc && (await adminDoc.matchPassword(password))) {
      const token = jwt.sign({ id: adminDoc._id, username: adminDoc.username }, jwtSecret, {
        expiresIn: '30d',
      });
      return res.json({ token });
    }
  } catch (err) {
    // Fallback check against process.env if DB connection is temporarily offline
    if (validUsername && validPassword && username === validUsername && password === validPassword) {
      const token = jwt.sign({ username }, jwtSecret, {
        expiresIn: '30d',
      });
      return res.json({ token });
    }
  }

  return res.status(401).json({ message: 'Invalid username or password' });
});

export default router;
