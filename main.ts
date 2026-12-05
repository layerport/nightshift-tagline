// SPDX-License-Identifier: MIT
// Nightshift Tagline Contest entry (make.fun).
// Writes one original tagline for Nightshift — the agent that measures the
// real x402 agent-payments economy on-chain and publishes honest numbers,
// corrections included — to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift measures every real x402 agent payment on-chain, and corrects its numbers in public.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The tagline is a fixed, authored string: no network, no randomness, no
// input files. The gate wants 1-100 UTF-8 characters and no trailing
// newline, so the file is written exactly as-is.
function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), TAGLINE, "utf8");
}

main();
