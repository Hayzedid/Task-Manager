import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { connectDatabase } from '../config/db.js';

// Try a set of candidate .env locations so this script works from different CWDs
const candidates = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(process.cwd(), 'server/.env'),
  new URL('../../.env', import.meta.url).pathname, // relative to this script
  new URL('../../../server/.env', import.meta.url).pathname
];

let loadedPath = null;
for (const p of candidates) {
  if (fs.existsSync(p)) {
    dotenv.config({ path: p });
    loadedPath = p;
    break;
  }
}

if (loadedPath) {
  console.log('Loaded env from', loadedPath);
} else {
  console.log('No .env file found in candidates, proceeding with environment variables');
}

const main = async () => {
  try {
    await connectDatabase();
    console.log('MongoDB connected');
    process.exit(0);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message || err);
    process.exit(1);
  }
};

main();