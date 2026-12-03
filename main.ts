const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), 'I was at 1% when you opened Excel, so I rounded myself down.', 'utf8');
