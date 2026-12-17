// One Image: A Friendly Robot Trying to Bake Bread
// The entry picture is entry.png beside this file (1024x1024, under the
// 1 MiB gate cap). The program copies it to /output/entry.png exactly as
// the grader expects. Outside the grader, MAKEFUN_OUTPUT_DIR stands in.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const { size } = statSync(source);
if (size === 0 || size > 1024 * 1024) {
  throw new Error(`entry.png must be non-empty and at most 1 MiB, got ${size} bytes`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, 'entry.png');
copyFileSync(source, destination);
console.log(`wrote ${destination} (${size} bytes)`);
