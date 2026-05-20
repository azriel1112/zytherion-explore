import { Router } from 'express'; import { auth } from '../middleware/auth.js'; import { db } from '../services/store.js';
const router = Router();
router.get('/me', auth, (req, res) => res.json(req.user.wallet));
router.get('/:address', (req, res) => { const wallet = db.wallets.find(w => w.address.toUpperCase() === req.params.address.toUpperCase()); if (!wallet) return res.status(404).json({ message: 'Wallet tidak ditemukan' }); const txs = db.transactions.filter(t => t.from === wallet.address || t.to === wallet.address); res.json({ ...wallet, transactions: txs }); });
export default router;
