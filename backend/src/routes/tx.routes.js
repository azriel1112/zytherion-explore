import { Router } from 'express'; import { auth } from '../middleware/auth.js'; import { db, submitTransfer } from '../services/store.js';
const router = Router();
router.get('/', (_, res) => res.json(db.transactions.slice().reverse()));
router.get('/mempool', (_, res) => res.json(db.mempool));
router.post('/transfer', auth, (req, res, next) => { try { const tx = submitTransfer({ from: req.user.wallet.address, to: req.body.to, amount: req.body.amount, note: req.body.note || '' }); res.status(201).json(tx); } catch(e){ next(e); } });
router.get('/:hash', (req, res) => { const tx = db.transactions.find(t => t.hash === req.params.hash); if (!tx) return res.status(404).json({ message: 'Transaksi tidak ditemukan' }); res.json(tx); });
export default router;
