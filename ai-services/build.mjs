// Builds the AI services site (services.superthincr.com) into dist/ai-services.
// Run: node ai-services/build.mjs. CSS, JS and fonts live in dist/ai-services/assets.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import home from './home.mjs';
import anyoneCanCode from './anyone-can-code.mjs';
import { layout } from './partials.mjs';

const out = fileURLToPath(new URL('../dist/ai-services/', import.meta.url));
for (const page of [home, anyoneCanCode]) {
  mkdirSync(out + page.path, { recursive: true });
  writeFileSync(out + page.path + 'index.html', layout(page));
  console.log('built', page.path || '/');
}
