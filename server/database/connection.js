import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('auth.db');

export default db;