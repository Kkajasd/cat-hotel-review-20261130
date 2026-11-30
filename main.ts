// Cat Hotel Review: One Line, No Mercy — make.fun entry (program/v1,
// Node stdlib only). Writes one review line to /output/entry.txt. No
// network, deterministic: the same bytes on every run. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: the cat rates its human like a hotel — bed, room service,
// concierge — and the joke is feline through and through: the complaint is
// about a door, judged by staring at it. No knocked glass, no 3am feeding,
// no cardboard box: the brief calls those the usual material.
const ENTRY =
  "One star: the bed was acceptable, the room service arrived late and trembling, and the concierge still hasn't learned which door I mean when I stare at it.";

// Gate, mirroring the competition rules: UTF-8 text, 1-159 characters,
// not only whitespace, a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-159 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
