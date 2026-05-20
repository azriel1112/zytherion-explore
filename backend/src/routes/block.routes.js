import { Router } from 'express'; import { auth, adminOnly } from '../middleware/auth.js'; import { db, mineBlock } from '../services/store.js';
const router = Router();
router.get('/', (_, res) => res.json(db.blocks.slice().reverse()));
router.post('/mine', auth, adminOnly, (req, res) => res.status(201).json(mineBlock(req.user.wallet.address)));
router.get('/search/:query', (req, res) => { const q = req.params.query.toUpperCase(); const block = db.blocks.find(b => String(b.height) === q || b.hash === q); const tx = db.transactions.find(t => t.hash === q); const wallet = db.wallets.find(w => w.address.toUpperCase() === q); res.json({ type: block ? 'block' : tx ? 'transaction' : wallet ? 'wallet' : 'none', data: block || tx || wallet || null }); });
router.get('/:heightOrHash', (req, res) => { const q = req.params.heightOrHash.toUpperCase(); const block = db.blocks.find(b => String(b.height) === q || b.hash === q); if (!block) return res.status(404).json({ message: 'Block tidak ditemukan' }); res.json(block); });
export default router;
