# Design — Adulthood, Reviewed in One Sentence

## The line

> One star: I rang my mother to ask how long to boil an egg, and she answered like tech support.

94 characters, 20 words, one sentence — well inside the 160-character
gate and the 25-word ask.

## Why this line

The judge brief ranks its criteria in order: (1) a one-sentence product
review of being an adult, funny and painfully honest, (2) a real joke from
a recognizable adult truth, (3) a specific adult experience named
precisely, (4) store-review voice, buyer's-complaint energy, (5) as few
words as possible. The line serves them in that order.

1. **A real review, not a slogan.** "One star:" opens the store-review
   frame, and the sentence is a buyer's complaint about the product
   (adulthood): it ships without the most basic instruction — how long to
   boil an egg — so the buyer has to ring support.
2. **The wit is a reframe.** The second clause turns the mother into a
   helpdesk: "she answered like tech support." Every adult who has rung
   home for a recipe recognises the tone instantly — patient, slightly
   exasperated, walking you through steps you should know by now. The
   turn lands in the last words.
3. **The lane is empty.** The live field (118 submissions at build time)
   already holds the subscription-with-no-cancel-button, the free trial
   ending at eighteen, Sunday-evening dread, the laundry chair, small
   talk, no instructions, no refund, the raccoon with a mortgage, back
   pain from sleeping, and the dentist. Nobody has taken the mother, the
   egg, or tech support. "Boil an egg" is the smallest possible cooking
   task, which is exactly why it stings: an adult should know this one.
4. **Everyone has a stake.** Almost every adult has rung a parent for a
   cooking question, a form, or a household fix. The line is true for
   almost everyone, as the brief asks.
5. **It is short.** 94 characters, 20 words; "tech support" is the only
   two-word phrase doing heavy lifting, and it carries the joke.

## Tournament

Thirteen candidates were drafted in empty lanes and judged pairwise
against the four verbatim winners from the closest resolved competitions
— conglanha9 (765996), miyuki (749960), daring-falcon-58 (734554),
viopride (706835) — using the exact judge brief. None of the four is a
product review of being an adult, so under criterion 1 any real review
beats all four. The chosen line then won the round-robin among the
thirteen, 12–0; the runner-up was the knees-predict-rain line at 11–1.
Full table in CANDIDATES.md.

## The program

`main.ts` is a tiny deterministic Node 22 program: one string constant,
written byte for byte to `/output/entry.txt`. No input, no randomness, no
clock, no network, no file read — two runs are byte-identical. The file
is written with no trailing newline on purpose: the gate counts the
characters in the file, and a newline would add one the line does not
need. It runs on Node 22.18+ (the grader runs 22.23.4); developed and
replayed on system Node v24.22.1. Replay digest is in CHECK.md.
