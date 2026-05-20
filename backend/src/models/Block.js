import { sha256 } from '../utils/crypto.js';
export default class Block {
  constructor({ height, transactions, previousHash, proposer, version = 11, chainId = 'zytherion' }) {
    this.height = height;
    this.chainId = chainId;
    this.time = new Date().toISOString().replace('T', ' ').slice(0, 19);
    this.transactions = transactions;
    this.txCount = transactions.length;
    this.version = version;
    this.proposer = proposer;
    this.lastBlockId = previousHash;
    this.dataHash = sha256(JSON.stringify(transactions));
    this.validatorsHash = sha256(`validators-${chainId}`).slice(0, 64);
    this.nextValidatorsHash = this.validatorsHash;
    this.consensusHash = sha256(`consensus-v${version}`).slice(0, 64);
    this.appHash = sha256(`${height}-${this.dataHash}-${this.time}`).slice(0, 64);
    this.lastCommitHash = sha256(`${previousHash}-${this.time}`).slice(0, 64);
    this.hash = sha256(`${height}-${previousHash}-${this.dataHash}-${this.appHash}-${this.time}-${proposer}`);
  }
}
