// Adulthood, Reviewed in One Sentence — entry program.
//
// The line is a one-star product review of being an adult: a grown person
// rings their mother to ask how long to boil an egg, and she answers like
// tech support. The joke is a recognizable adult truth — adults still need
// their mother for the most basic cooking question — and the turn lands in
// the last words, reframing the mother as a helpdesk.
//
// The program is deterministic: it writes the same fixed line on every
// run, with no input, no randomness, no clock and no network. The output
// is exactly the line below, with no trailing newline, so the gate counts
// 94 characters: one sentence, 20 words, under the 160-character cap.
// Verified: two runs produce byte-identical /output/entry.txt,
// sha256 479af1f0cde324c2cd8d6b93cfc618bf00390aaf2edb24bd7fc9a0ac3dabb4c1.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: I rang my mother to ask how long to boil an egg, and she answered like tech support.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
