// One-Line Tech Roast — make.fun entry u-hamsyh-one-line-tech-roast-9db19b54
// Writes exactly one roast line to entry.txt in the output directory.
// Node 22.18+, no dependencies, no network.
const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const LINE =
  "My AI assistant invented a source, cited it twice, and emailed the author — who replied.";

// Fail loudly instead of writing a bad entry: one line, 1–160 chars.
if (!LINE || LINE.length > 160 || /[\r\n]/.test(LINE)) {
  throw new Error("Roast line must be a single line of 1–160 characters.");
}

const outDir = (process.env.MAKEFUN_OUTPUT_DIR || "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
