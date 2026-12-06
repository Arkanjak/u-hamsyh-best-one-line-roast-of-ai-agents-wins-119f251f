// Best One-Line Roast of AI Agents Wins
// Writes the single-sentence roast to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast =
  'The AI agent revolution is a chatbot rebranded by marketing, still asking a human to click approve before it autonomously ruins your afternoon.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), roast, 'utf8');
console.log(roast);
