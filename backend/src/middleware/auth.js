import jwt from 'jsonwebtoken';
import { db } from '../services/store.js';
export function auth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Token diperlukan' });
  try { const data = jwt.verify(token, process.env.JWT_SECRET || 'zytherion-capstone-secret'); req.user = db.users.find(u => u.id === data.id); if (!req.user) return res.status(401).json({ message: 'User tidak valid' }); next(); }
  catch { res.status(401).json({ message: 'Token tidak valid' }); }
}
export function adminOnly(req, res, next) { if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Admin only' }); next(); }
