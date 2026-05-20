import { Router } from 'express'; import bcrypt from 'bcryptjs'; import jwt from 'jsonwebtoken'; import { createUser, db, publicUser } from '../services/store.js'; import { auth } from '../middleware/auth.js';
const router = Router();
const sign = (u) => jwt.sign({ id: u.id, role: u.role }, process.env.JWT_SECRET || 'zytherion-capstone-secret', { expiresIn: '7d' });
router.post('/register', (req, res, next) => { try { const { name, email, password } = req.body; const user = createUser(name, email, password, 'user', 250); res.status(201).json({ token: sign(user), user: publicUser(user) }); } catch(e){ next(e); } });
router.post('/login', (req, res) => { const user = db.users.find(u => u.email === req.body.email); if (!user || !bcrypt.compareSync(req.body.password, user.passwordHash)) return res.status(401).json({ message: 'Email atau password salah' }); res.json({ token: sign(user), user: publicUser(user) }); });
router.get('/me', auth, (req, res) => res.json(publicUser(req.user)));
export default router;
