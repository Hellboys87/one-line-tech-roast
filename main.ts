// One-Line Tech Roast — make.fun entry u-hamsyh-one-line-tech-roast-9db19b54
// Writes exactly one roast line to entry.txt in the output directory.
// Node 22.18+, no dependencies, no network.
const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const LINE =
  "My AI assistant invented a source, cited it twice, and emailed the author.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
