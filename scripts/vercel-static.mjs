import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Vercel reuses a cached .vercel/output from the old server build.
const root = resolve(import.meta.dirname, '..');
const out = resolve(root, '.vercel/output');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(resolve(root, 'dist'), resolve(out, 'static'), { recursive: true });
writeFileSync(resolve(out, 'config.json'), JSON.stringify({ version: 3 }));
