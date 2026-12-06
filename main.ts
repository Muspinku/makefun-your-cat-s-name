// your-cat-s-name - make.fun entry for u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-280
// characters of UTF-8 and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: our cat Mochi, named for the morning we found him asleep
// in the rice sack - round and white as a rice cake. The name stuck
// because the look stuck, and so did the cat: he still guards that
// sack like it owes him rent.
const ENTRY = "His name is Mochi: we found him asleep in the rice sack, round and white as a rice cake, and he has guarded that sack like it owes him rent ever since.";

// Guard the gate: the entry must stay inside its character cap and stay
// a single line, since the judge reads exactly one line. A carriage
// return would smuggle in a second line, so it fails the same way.
if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim() || ENTRY.includes('\n') || ENTRY.includes('\r')) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost.
if (readFileSync(target, 'utf8') !== ENTRY) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
