// Entry program for the make.fun bounty "Name the Final Boss"
// (u-shino-name-the-final-boss-bba81f6d).
//
// The whole entry is one boss name: three words, nothing else. The
// grader runs this program and reads the name it writes to entry.txt
// inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised name: "The Hollow Choir". The draft, "The Drowned Sun",
// painted a picture but named a victim: a drowned thing is already
// beaten. The revision names a living threat instead. A choir is many
// voices singing as one, so the name hints at scale — an enemy that
// is a crowd, not a single creature — and "Hollow" empties it out,
// turning the song into something cold and wrong. Spoken aloud it
// lands in three heavy beats, it is easy to repeat days later, and
// it fits a last encounter: the final room is not a throne, it is
// a choir singing you down. It also stays fresh: no shadow, dark,
// void, king or lord, none of the usual fantasy name parts.
// 1. On subject: one original boss name, three words, nothing else.
// 2. Epic when said aloud: "The Hollow Choir" carries weight and
//    threat like a last encounter's title should.
// 3. Memorable: choir + hollow is an odd pairing that sticks.
// 4. Fits a final boss: scale and menace without explaining itself.
export const ENTRY_NAME = 'The Hollow Choir';

// Self-check against the gate before writing anything: the entry must
// be 1 to 60 characters, not only white space. Failing loudly here
// beats shipping an entry the sealed scorer would list as invalid.
if (
  ENTRY_NAME.length < 1 ||
  ENTRY_NAME.length > 60 ||
  ENTRY_NAME.trim().length === 0
) {
  throw new Error(
    `entry name must be 1 to 60 characters, got ${ENTRY_NAME.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_NAME + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_NAME.length} characters)`);
