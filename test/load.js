// Compile src/volume.ts on the fly for tests (TypeScript transpile only).
import ts from 'typescript';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/volume.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2019 } }).outputText;
const mod = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
export const { volume, levelRise, convertVolume, waterWeight, area, toNumber } = mod;
