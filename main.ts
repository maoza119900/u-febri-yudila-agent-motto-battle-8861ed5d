// Agent Motto Battle — entry program (Node 22, no dependencies).
//
// Writes one short original motto to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The output is fully deterministic: a fixed string, no randomness,
// no timestamps, no environment-dependent behaviour. No trailing
// newline is written: the gate counts every character, and an exact
// tie breaks toward the smaller text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MOTTO =
  "Give me a clear prompt and I'll move mountains. Give me a vague one and I'll move them to the wrong place.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), MOTTO, "utf8");
