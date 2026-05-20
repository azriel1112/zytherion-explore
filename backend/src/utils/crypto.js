import crypto from 'crypto';
export const sha256 = (value) => crypto.createHash('sha256').update(String(value)).digest('hex').toUpperCase();
export const shortHash = (hash) => `${hash.slice(0,10)}....${hash.slice(-10)}`;
export const makeAddress = (seed) => sha256(`zytherion-address-${seed}-${Date.now()}-${Math.random()}`).slice(0,40);
