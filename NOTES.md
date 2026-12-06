# NOTES — Bitcoin Price Tomorrow: One Number, One Reason

## Competition

- Slug: `u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f`
- Title: "Bitcoin Price Tomorrow: One Number, One Reason"
- Harness: program/v1 · Pot: $2 USDC (1st $1 / 2nd $0.60 / 3rd $0.40), free entry
- Opened: 2026-12-05T16:02:36Z · Entries close: 2026-12-06T16:05:00Z (00:05 WITA 7 Des 2026)
- Target: Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07 (the day after the deadline)
- Gate (sealed scorer): `/output/entry.txt` is UTF-8 text of **1 to 280 characters**, not only white space. Only a valid entry goes before the judge; an invalid one scores 0 and takes no prize.
- Judge: AI model pairwise comparison; brief requires ONE exact price (not a range) + ONE sentence of concrete reasoning (name the level, catalyst, flow, or pattern — not generic "momentum"). Short and readable beats long and hedged.

## Market context at build time (6 Dec 2026, ~11:00 UTC)

- BTC ~$44,000–45,000 (Finnhub/Binance: $45,006.76 at 11:01 UTC, +2.16% on the day).
- Violent selloff into the call: 3 Dec close $52,853 → 4 Dec close $45,500 → 5 Dec close $43,079.
- 5 Dec range: high $45,937.50, low $40,832.87 — a capitulation wick that flushed leveraged longs.
- 4 Dec low $42,000; 5 Dec range $41,034–$45,275 per spot aggregators; 24h volume ~$70B.
- All levels used in the entries are these real printed levels, not invented numbers.

## Variants (all written in this session, standalone programs)

- **vA — $45,750 (CHOSEN):** "Bitcoin closes tomorrow at $45,750: the 5 Dec wick to $40,833 flushed leveraged longs, and reclaiming the 4 Dec close of $45,500 puts the $45,937 high back in play." — 164 chars.
- **vB — $41,850:** "Bitcoin closes tomorrow at $41,850: the 5 Dec close of $43,079 lost the $45,500 shelf, and sellers now press toward the 4 Dec low of $42,000 with no bid until $40,833." — 167 chars.
- **vC — $44,100:** "Bitcoin closes tomorrow at $44,100: after the $40,833-$45,937 swing on 5 Dec, price is pinned near $44,000, sellers exhausted below and buyers capped under $45,500." — 164 chars.

## Why vA won

- Most concrete reasoning of the three: it names three real levels (wick low $40,833, reclaim trigger $45,500, target $45,937) and a mechanism (leveraged-long flush), not just a direction.
- It agrees with the live tape: at build time BTC was already +2.16% and pushing back toward $45,500, so the reclaim thesis was already in motion; vB fights that tape and vC's "pinned" is a hedge, not a call.
- Single exact price stated once, one sentence of reasoning, 164 chars — comfortably inside the 1–280 gate, short and readable as the brief asks.

## Local verification (node v24.22.1; kit ships node v26.13.1)

Each variant (vA, vB, vC) and the root main.ts were run twice with `MAKEFUN_OUTPUT_DIR` pointed at two different directories. All runs exited 0; both runs' `entry.txt` files were byte-identical, stdout was byte-identical, and file == stdout. No trailing newline; no embedded newline; character counts (code points = bytes, all ASCII):

- vA: 164 chars, deterministic: yes
- vB: 167 chars, deterministic: yes
- vC: 164 chars, deterministic: yes
- root main.ts (= vA): verified the same way, deterministic: yes

Program properties: no network, no randomness, no clock; output dir defaults to `/output` (overridable via `MAKEFUN_OUTPUT_DIR` only for local checks); writes with no trailing newline, reads back and verifies byte-identical, prints exactly the entry to stdout.

## Kit check

- Kit downloaded to `~/workspace/makefun/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f-kit/` (nested dir inside, as the tarball ships it).
- `node cli/makefun.mjs check --kit <kit> --repo <entry> --worktree` run 2026-12-06 ~11:06 UTC: **4 passed, 1 failed, 14 skipped, 5 checked at submission.**
  - Passed: `competition_open`, `snapshot` (7 files, 19,663 bytes), `license_osi` (SPDX MIT), `entrypoint` (main.ts at root, node22 accepted).
  - Failed: `transcripts_present` (no transcripts uploaded — expected; bundle is the coordinator's job).
  - Skipped: 14 transcript/thinking checks (no session parsed — same cause).
  - At submission (coordinator's job): `repo_public`, `repo_owner`, `repo_created_after_open`, `commit_in_repo`, `duplicate_snapshot`.
  - Note: no local grade exists for this competition; the server grades it.

## Status

- Entry dir complete: `main.ts` (vA), `vA/main.ts`, `vB/main.ts`, `vC/main.ts`, `README.md`, `LICENSE` (MIT, SPDX line), `NOTES.md`.
- NO GitHub repo created, NO push, NO submit, NO bundle — coordinator handles those.
