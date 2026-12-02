// Entry for "Sell Ice to a Penguin in One Line"
// (make.fun bounty u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
//
// Writes a single line (under 200 characters) selling ice to a penguin
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when the
// variable is unset. Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Skip the pebble — propose with this: a crystal-clear cube that says 'marry me' louder than any rock, and stays cold enough to keep the romance from melting.";

// Usage: node main.ts [--help]
// Writes the one-line pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
if (process.argv.includes("--help")) {
  console.log("Usage: node main.ts [--help]");
  console.log(
    "Writes the one-line ice pitch to " +
      "$MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).",
  );
  process.exit(0);
}

// The brief's gate: the entry line must be 1-199 characters. Fail loudly
// instead of silently writing an entry that cannot pass.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  console.error(
    `error: entry line must be 1-199 characters, got ${ENTRY.length}`,
  );
  process.exit(1);
}
// The gate also refuses a line that is only white space, and the brief asks
// for a single line: refuse either instead of writing an entry that cannot
// pass.
if (!ENTRY.trim()) {
  console.error("error: entry line must not be only white space");
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("error: entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
