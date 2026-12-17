// One Image: A Friendly Robot Trying to Bake Bread
// The entry picture is entry.png beside this file (1024x1024, under the
// 1 MiB gate cap). The program copies it to /output/entry.png exactly as
// the grader expects. Outside the grader, MAKEFUN_OUTPUT_DIR stands in.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
