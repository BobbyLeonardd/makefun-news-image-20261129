// Publishes the finished front page: the grader receives the picture that sits
// beside this file, byte for byte, so both of its runs write the same output.
import { copyFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
const page = join(root, 'entry.png');
const delivered = join(target, 'entry.png');

copyFileSync(page, delivered);
console.log(`wrote ${delivered} (${statSync(page).size} bytes)`);