import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import Block from '../models/Block.js';
import { makeAddress, sha256 } from '../utils/crypto.js';

export const db = { users: [], wallets: [], transactions: [], mempool: [], blocks: [] };
export function initDemoData() {
  if (db.users.length) return;
  const admin = createUser('Zytherion Admin', 'admin@zytherion.local', 'admin123', 'admin', 5000);
  const user = createUser('Demo User', 'user@zytherion.local', 'user123', 'user', 1000);
  const genesisTx = createTransaction({ from: 'GENESIS', to: admin.wallet.address, amount: 5000, fee: 0, note: 'Genesis allocation' });
  const userTx = createTransaction({ from: admin.wallet.address, to: user.wallet.address, amount: 1000, fee: 1, note: 'Initial demo transfer' });
  mineBlock(admin.wallet.address, [genesisTx, userTx]);
  for (let i = 0; i < 4; i++) mineBlock(admin.wallet.address, [createTransaction({ from: admin.wallet.address, to: user.wallet.address, amount: 1 + i, fee: 1, note: `Demo block ${i + 1}` })]);
}
export function createUser(name, email, password, role = 'user', balance = 0) {
  const exists = db.users.find(u => u.email === email); if (exists) throw Object.assign(new Error('Email sudah digunakan'), { status: 409 });
  const user = { id: uuid(), name, email, passwordHash: bcrypt.hashSync(password, 10), role, createdAt: new Date().toISOString() };
  const wallet = { id: uuid(), userId: user.id, address: makeAddress(email), balance, symbol: 'ZYT' };
  user.wallet = wallet; db.users.push(user); db.wallets.push(wallet); return user;
}
export function publicUser(user) { return { id: user.id, name: user.name, email: user.email, role: user.role, wallet: user.wallet }; }
export function findWallet(address) { return db.wallets.find(w => w.address.toUpperCase() === String(address).toUpperCase()); }
export function createTransaction({ from, to, amount, fee = 1, note = '' }) {
  const tx = { id: uuid(), hash: sha256(`${from}-${to}-${amount}-${fee}-${note}-${Date.now()}-${Math.random()}`), from, to, amount: Number(amount), fee: Number(fee), note, status: 'pending', createdAt: new Date().toISOString() };
  db.transactions.push(tx); return tx;
}
export function submitTransfer({ from, to, amount, note }) {
  const sender = findWallet(from), receiver = findWallet(to); if (!sender) throw Object.assign(new Error('Wallet pengirim tidak ditemukan'), { status: 404 }); if (!receiver) throw Object.assign(new Error('Wallet tujuan tidak ditemukan'), { status: 404 });
  const total = Number(amount) + 1; if (sender.balance < total) throw Object.assign(new Error('Saldo tidak cukup'), { status: 400 });
  sender.balance -= total; receiver.balance += Number(amount);
  const tx = createTransaction({ from, to, amount, fee: 1, note }); db.mempool.push(tx); return tx;
}
export function mineBlock(proposer, txs = db.mempool.splice(0)) {
  const previousHash = db.blocks.at(-1)?.hash || '0'.repeat(64);
  const block = new Block({ height: db.blocks.length + 1, transactions: txs, previousHash, proposer, chainId: process.env.CHAIN_ID || 'zytherion' });
  txs.forEach(tx => { tx.status = 'confirmed'; tx.blockHeight = block.height; });
  db.blocks.push(block); return block;
}
