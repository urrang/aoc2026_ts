import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const rawDay = process.argv[2];
const day = Number(rawDay);

if (!rawDay || !Number.isInteger(day) || day < 1) {
    console.error('Usage: npm run day <number>');
    process.exit(1);
}

const padded = String(day).padStart(2, '0');
const entry = resolve(process.cwd(), `src/day${padded}/index.ts`);

if (!existsSync(entry)) {
    console.error(`File not found: src/day${padded}/index.ts`);
    process.exit(1);
}

await import(pathToFileURL(entry).href);
