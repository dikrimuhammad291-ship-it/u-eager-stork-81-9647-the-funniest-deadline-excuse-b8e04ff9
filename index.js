'use strict';

const fs = require('node:fs');
const path = require('node:path');

// The funniest deadline excuse: a spoken apology with a concrete,
// surprising human detail — a toddler, a file renamed "poop", and
// a villain laugh. Fresh, specific, and something a real person
// would actually say out loud.
const ENTRY = "Sorry I'm late, my toddler renamed the file 'poop', deleted it, and laughed like a tiny villain.";

const outputDir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), ENTRY, 'utf8');
