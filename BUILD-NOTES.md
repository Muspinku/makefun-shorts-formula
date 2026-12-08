# BUILD NOTES — Best AI Shorts Formula — Lock Hook, Caption & Retention

- **Bounty:** https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
- **Slug:** u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
- **Prize:** $2 (1st $1 / 2nd $0.60 / 3rd $0.40), free entry, blind pairwise jury
- **Closes:** 9 Des 2026 08:50 WIB (ronde 1 cutoff 8 Des 16:59 WIB)
- **Pattern:** BIASA (bundle + transcript, bukan senyap)

## Repo

- **URL:** https://github.com/Muspinku/makefun-shorts-formula
- **Branch:** main (2 commits: initial entry, then BUILD-NOTES)
- **Files:** main.ts, README.md, LICENSE (MIT, Copyright (c) 2026 Muspinku), .makefun/owner.json, .gitignore (out/), AUDIT.md, BUILD-NOTES.md, screenshots/entry-card.png

## Entry text (final, v3)

> "HOOK 0-2s: alarm 06:00, balance hidden, 'My AI farmed while I slept, look!' CAP: word-by-word, bold white, yellow $/time, low. BEATS 0-6 alarm,6-18 02:00/03:30/05:00,18-24 fail,24-30 balance+Q tomorrow. TOOLS: CapCut+Runway, ElevenLabs, 1080x1920/30fps. LOCKS: same 3 each ep."

- **Characters:** 276 (JS string length)
- **Bytes (UTF-8):** 276 (ASCII only)
- **Sections:** HOOK / CAP / BEATS / TOOLS / LOCKS + all example beats

## Local test results

- `MAKEFUN_OUTPUT_DIR=out node main.ts` → exit 0, "Wrote 276 characters to out/entry.txt"
- `out/entry.txt`: byte-identical to ENTRY, no trailing newline
- Determinism: two runs compared with `cmp` → identical
- Edge cases (scratch files /tmp/shorts-edge.mjs + /tmp/shorts-edge2.mjs, NOT committed): 17/17 PASS
  - accepted: ENTRY itself
  - rejected: empty, whitespace-only, >280 chars, newline, leading/trailing space, missing HOOK/CAP/BEATS/TOOLS/LOCKS, missing beat 03:30, link (245-char test), wallet address (275-char test)
- Node v24.22.1, stdlib only, no dependencies

## About status (verified via gh api)

- description: "Compact repeatable formula for AI Shorts: hook, caption & retention locks, applied to 'I Let My AI Farm a Testnet While I Slept' — make.fun bounty entry"
- homepage: bounty URL (https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703 — from the detail JSON `url` field; the task text's /competitions/ form differs, /bounty/ is the verified one)
- visibility: public, default_branch: main
- owner.json on remote verified: wallet AVM5Fti6fpQ3XHuxtoxzxCotLU7ghJuHk9QA2uqjBNoW
- README badges on remote verified (3 make.fun badges, slug + repo name Muspinku/makefun-shorts-formula)

## Audit — 3 biggest weaknesses found and fixed

1. **v1 322 karakter (over cap 280):** notasi dipadatkan → v2 268 karakter.
2. **v2 tanpa tool generate:** tambah Runway ("CapCut+Runway") → v3 276 karakter.
3. **Hook line v1 pakai em dash (non-ASCII):** ganti "slept, look!" — ASCII murni, chars = bytes = 276.

## Status

**BUILD-READY.** Pushed to GitHub, About + owner.json + README verified.
NOT submitted, NOT bundled, no kit downloaded. Ready for parent to submit.
