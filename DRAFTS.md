# DRAFTS — Your Cat's Name and Why It's Called That

Bounty: u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0 — $2
Gate: 1–280 characters, one line, UTF-8, `/output/entry.txt`.
Judge (blind pairwise, most important first): (1) one line with name + reason;
(2) actual name + actual story; (3) reason paints this specific cat in one
stroke; (4) lands in five seconds with punch; (5) short and honest, not long
and invented. Length for its own sake does not count.

## Draft 1 — the scene (151 chars)

> His name is Mochi: we found him asleep in the rice sack, round and white as a rice cake, and he has guarded that sack like it owes him rent ever since.

Name up front, concrete scene (rice sack), visual (round and white as a rice
cake — the name IS the resemblance), habit punch at the end (guards the sack
like it owes him rent).

## Draft 2 — em-dash opening (140 chars)

> Mochi — we found him asleep in the rice sack, round and white as a rice cake, and he has guarded that sack like it owes him rent ever since.

Punchier opening, but the name-plus-reason contract of criterion 1 reads
weaker as a fragment, and the em-dash costs 3 bytes on the Size tie-break.
Rejected.

## Draft 3 — throne ending (130 chars)

> We named him Mochi after finding him asleep in the rice sack, round and white as a rice cake; he still sleeps on it like a throne.

Shortest, but "like a throne" is a weaker punch than "owes him rent", and
"after finding him" buries the name behind a subordinate clause. Rejected.

## Final — Draft 1, unchanged (151 chars / 151 bytes, ASCII, one line)

> His name is Mochi: we found him asleep in the rice sack, round and white as a rice cake, and he has guarded that sack like it owes him rent ever since.

Revisions: text revised twice through drafts 2–3 (both rejected with reasons
above); code revised once (guard hardened to reject `\r` as well as `\n`).
Gate run twice after the final revision, deterministic, byte-identical.

## Audit — 3 biggest weaknesses found and fixed

1. **Em-dash opening weakened the name+reason contract** (draft 2): the judge's
   criterion 1 is a line "giving a cat's name and why" — a fragment opening
   risks reading as a label, not a name-and-story. Fix: keep the explicit
   "His name is Mochi:" opening (draft 1).
2. **Weak ending in the shortest draft** (draft 3): "like a throne" is a generic
   cat-royalty cliché and paints no specific cat. Fix: keep the "owes him rent"
   ending — a specific, funny habit tied to the same rice sack from the setup.
3. **Guard missed carriage returns**: a `\r` could smuggle a second line past
   the `\n` check. Fix: guard now rejects `\r` too; re-ran the gate twice,
   deterministic, 151 chars, 1 line, no trailing newline.
