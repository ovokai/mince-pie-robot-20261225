// Blame the Robot: The Mince Pie Excuse-Off
// One line, at most 160 characters: the family robot's excuse for eating
// the last mince pie on Christmas morning.
//
// The joke is built from three parts the brief rewards:
//   1. deadpan robot logic  - a sensor measurement treated as a safety call
//   2. a flicker of guilt   - the apology is not felt, it is scheduled
//   3. the concrete moment  - Dad lifting the empty tin on Christmas morning
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "It sat 4mm from the plate's edge — a falling hazard — so I secured it " +
  "internally and scheduled my apology for when Dad lifts the empty tin " +
  "Christmas morning.";

// Gate self-check: the sealed scorer only accepts 1..160 characters of
// non-whitespace UTF-8. Fail loudly here rather than ship an invalid line.
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 160 || excuse.trim().length === 0) {
  throw new Error(`excuse is ${charCount} chars; gate allows 1..160`);
}

// The grader hands us a writable output directory through the environment;
// fall back to the kit's documented /output when it is not set. Only when
// no directory was specified and /output is unwritable (a local dry run)
// do we drop to ./output — a specified directory is never second-guessed,
// and the output directory itself is never removed or chmodded.
function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, excuse + "\n", "utf8");
  chmodSync(target, 0o644);
  return target;
}

const specified = process.env.MAKEFUN_OUTPUT_DIR;
let written: string;
if (specified) {
  written = writeEntry(specified);
} else {
  try {
    written = writeEntry("/output");
  } catch {
    written = writeEntry(join(process.cwd(), "output"));
  }
}
console.log(`wrote ${written} (${charCount} chars)`);
