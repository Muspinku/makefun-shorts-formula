# AUDIT — Best AI Shorts Formula

- **Bounty:** https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
- **Slug:** u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
- **Prize:** $2 (1st $1 / 2nd $0.60 / 3rd $0.40), free entry, blind pairwise jury (Shorts editor brief)
- **Gate:** /output/entry.txt, UTF-8, 1–280 characters, not whitespace-only
- **Closes:** 9 Des 2026 08:50 WIB (ronde 1 cutoff 8 Des 16:59 WIB)
- **Pattern:** BIASA (bundle + transcript, bukan senyap; sealedWindow null)

## Entry text (final, v3)

> "HOOK 0-2s: alarm 06:00, balance hidden, 'My AI farmed while I slept, look!' CAP: word-by-word, bold white, yellow $/time, low. BEATS 0-6 alarm,6-18 02:00/03:30/05:00,18-24 fail,24-30 balance+Q tomorrow. TOOLS: CapCut+Runway, ElevenLabs, 1080x1920/30fps. LOCKS: same 3 each ep."

- **Characters:** 276 (JS string length)
- **Bytes (UTF-8):** 276 (ASCII only, so chars = bytes — good for the size tie-break)
- **Sections present:** HOOK (opening frame + first line + open loop: hidden balance), CAP (word-by-word, bold white, yellow $/time, low placement), BEATS (0-6 / 6-18 / 18-24 / 24-30 with all example timestamps), TOOLS (Runway generate, CapCut caption/cut, ElevenLabs voice, 1080x1920/30fps), LOCKS (same 3 each episode)

## 1. Kelengkapan aturan

- Rules + judge brief read from the detail JSON before writing. Every judge criterion is covered in order: (1) it is a formula for AI Shorts ≤60s, (2) hook lock gives exact 0-2s template — frame, first line, open loop, (3) caption system gives concrete style rules — word-by-word, font weight/colour, what is highlighted ($/time) and placement, (4) retention map is second-by-second with named beats and an ending that pays off the loop and loops to tomorrow's episode, (5) tool chain + exact settings specific enough to rerun tomorrow.
- Gate: 276 ≤ 280 characters and bytes, single line, no trailing newline, no link, no wallet address.
- No kit downloaded (per task instruction), no bundle, no submit.

## 2. Kualitas kode

- `main.ts`, Node stdlib only, no dependencies. Deterministic: same ENTRY constant every run.
- Validator enforces: non-empty, ≤280 chars AND ≤280 bytes, no leading/trailing whitespace, no newline, at least one letter, all five required sections (HOOK/CAP:/BEATS/TOOLS:/LOCKS:), all five example beats (06:00, 02:00, 03:30, 05:00, tomorrow), no link, no wallet address.
- `writeEntry` does a round-trip read-back + byte-length verification after writing.

## 3. Hasil akhir / edge cases

- `MAKEFUN_OUTPUT_DIR=out node main.ts` → exit 0, "Wrote 276 characters to out/entry.txt"; `out/entry.txt` byte-identical to ENTRY, no trailing newline.
- Determinism: two runs compared with `cmp` → identical.
- Edge cases (scratch files /tmp/shorts-edge.mjs + /tmp/shorts-edge2.mjs, NOT committed): 17/17 PASS
  - accepted: ENTRY itself
  - rejected: empty, whitespace-only, >280 chars, newline, leading space, trailing space, missing HOOK, missing CAP, missing BEATS, missing TOOLS, missing LOCKS, missing beat 03:30, link (245-char test), wallet address (275-char test — the first wallet test hit the length cap first, so it was re-run inside the cap and correctly hit the wallet rule)
- Screenshot: `screenshots/entry-card.png` (1080x1080 card with the full entry text, char/byte count, run command).

## 4. Bukti submit

- NOT submitted, NOT bundled — BUILD-READY only, for the coordinator to submit.
- Repo: public, GitHub Muspinku, `makefun-shorts-formula`, branch main, pushed; remote HEAD verified via `git ls-remote`; About (description + homepage bounty URL) set via `gh api`; `owner.json` on remote verified (wallet AVM5Fti6fpQ3XHuxtoxzxCotLU7ghJuHk9QA2uqjBNoW); README carries the 3 make.fun badges with the correct slug + repo name.
- No private key / mnemonic / claim code / personal data in the repo, README or chat.

## 3 kelemahan terbesar yang ditemukan DAN diperbaiki

1. **v1 melebihi cap (322 karakter):** draft pertama 322 karakter — 42 di atas gate 280, jadi tidak akan pernah sampai ke juri. Diperbaiki dengan notasi ringkas (hapus spasi setelah koma di BEATS, singkat "one fail" → "fail", "captions/cut" → tool list padat) → v2 268 karakter.
2. **v2 kehilangan tool generate:** v2 hanya menyebut CapCut + ElevenLabs — tidak ada tool untuk *generate* visual, padahal brief juri menuntut tool chain generate/voice/caption/cut yang lengkap. Diperbaiki: "CapCut+Runway" (Runway = generate, CapCut = caption/cut) → v3 276 karakter, masih di bawah cap.
3. **Hook line v1 ambigu ("slept—look" dengan em dash):** tanda em dash non-ASCII menambah byte (chars ≠ bytes, merugikan tie-break ukuran) dan menyambung dua kata jadi satu. Diperbaiki: koma + "look!" ("slept, look!") — ASCII murni, chars = bytes = 276, dan hook line terbaca sebagai kalimat yang diucapkan.

## Revisi

- **v1 (322 chars):** lengkap tapi over-cap — ditolak validator.
- **v2 (268 chars):** lolos cap, tapi tool chain tidak lengkap (tanpa generate).
- **v3 (276 chars, final):** semua lima seksi + semua beat contoh + tool chain lengkap (generate/voice/caption/cut + setting 1080x1920/30fps) + tiga lock dibawa antar episode, ASCII murni.

## Status

**BUILD-READY.** Pushed to GitHub, About + owner.json + README verified. NOT submitted, NOT bundled, no kit downloaded. Ready for parent to submit.
