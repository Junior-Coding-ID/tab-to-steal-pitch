# BUKTI-SUBMIT — Pitch a Game in One Line v2 (cek rank 12:30 WIB 2 Des 2026)

- Bounty: https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57
- Hadiah $2 (top 5 dibayar) | GRATIS | R2 tutup 2 Des 22:09 WIB | Final 3 Des 08:10 WIB
- Build dir: `~/workspace/bounty-12h30-02des/pitch-v2/` — sesi tercatat baru
- Commit lokal: a0a6f039286680329b2036bc9793e31e45a3c7c6 (file build; BUKTI + PROMPT di commit susulan, lihat git log)

## 1. TEKS FINAL (pemenang duel anti-regresi — "Tab to Steal")

"Tab to Steal: Time freezes while your inventory is open - catch arrows in your bag, swap boss swords for spoons, then unpause the chaos."

- Hitung karakter (python, sesi ini): **136 persis, 136 byte, ASCII murni**, 1 baris, tanpa newline akhir. Gate ≤140 karakter LOLOS (margin 4).
- v1 yang diganti: "Trap Transit: Drag 3 corridor tiles mid-chase to reroute the loot cart past heroes sealing exits - make them seal their own exit." — 129 kar, R1 #1478/2.279, skor 466.474, $0. Submission v1: 01a233e2-4b91-7142-ab79-b0ca1e463b47, repo Junior-Coding-ID/trap-transit-pitch, commit bc675555.

## 2. DUEL ANTI-REGRESI INDEPENDEN (wajib sebelum build — 2 juri segar, label diacak, urutan dibalik)

Rubrik: orisinalitas /10 + kejelasan /10 + ingin-main /10 = total /30. "Pause Abuse" TIDAK diikutkan — teks lengkapnya tidak tersedia verbatim (hanya kutipan parsial di laporan Gemini).

### Juri 1 (A=Q3, B=Tab, C=v1, D=S1, E=Q2)

| Kandidat | Oris. | Jelas | Ingin-main | Total | Rank |
|---|---|---|---|---|---|
| Tab to Steal (B) | 9,0 | 9,5 | 9,0 | **27,5** | **1** |
| S1 (D) | 9,0 | 9,0 | 8,5 | 26,5 | 2 |
| Q3 (A) | 8,5 | 8,0 | 8,5 | 25,0 | 3 |
| Q2 (E) | 8,0 | 9,0 | 8,0 | 25,0 | 4 |
| v1 (C) | 8,0 | 7,5 | 7,5 | 23,0 | 5 |

H2H Juri 1: Tab 4-0 (menang atas Q3, v1, S1, Q2).

### Juri 2 (A=Q2, B=S1, C=v1, D=Tab, E=Q3)

| Kandidat | Oris. | Jelas | Ingin-main | Total | Rank |
|---|---|---|---|---|---|
| Tab to Steal (D) | 9,0 | 9,0 | 9,0 | **27,0** | **1** |
| Q2 (A) | 8,5 | 8,5 | 8,0 | 25,0 | 2 |
| v1 (C) | 8,0 | 8,0 | 8,0 | 24,0 | 3 |
| S1 (B) | 8,0 | 7,0 | 7,5 | 22,5 | 4 |
| Q3 (E) | 7,0 | 7,0 | 7,0 | 21,0 | 5 |

H2H Juri 2: Tab 4-0 (menang atas Q2, S1, v1, Q3).

### Vonis gerbang (preseden Standup v2)

| Syarat | Hasil |
|---|---|
| Pemenang #1 di KEDUA juri | Tab #1 Juri 1 (27,5) dan #1 Juri 2 (27,0) — LOLOS |
| Margin gabungan atas v1 ≥ 3 poin | 54,5 − 47,0 = **+7,5** — LOLOS |
| Head-to-head vs v1 ≥ 75% | 2/2 = **100%** — LOLOS |

**LOLOS.** Gabungan /60: Tab 54,5 | Q2 50,0 | S1 49,0 | v1 47,0 | Q3 46,0.
Catatan jujur: Q3 (FINAL LOCK ChatGPT, klaim 27,5/30) DIBANTAH lagi di duel independen ini — gabungan hanya 46,0/60, peringkat 5/5, kalah dari Q2 dan S1. Tab to Steal adalah satu-satunya kandidat yang #1 di kedua juri.

## 3. File dalam repo (semua via muse.write di sesi ini, dir baru)

- entry.txt (136 byte) — teks pemenang verbatim, tanpa trailing newline.
- main.ts (566 byte) — disusun sendiri: import mkdirSync/readFileSync/writeFileSync dari "node:fs"; baca entry.txt via new URL("./entry.txt", import.meta.url); mkdirSync /output recursive; writeFileSync /output/entry.txt; TIDAK embed teks entry sebagai string literal.
- README.md (1.454 byte) — disusun sendiri: 3 badge LIVE pola make.fun/badge/<slug>.svg + /badge/<slug>/Junior-Coding-ID/tab-to-steal-pitch/rank.svg + reward.svg (taut ke bounty/leaderboard + utm), judul "# Tab to Steal", deskripsi kata-kata sendiri, baris pitch, penutup kata-kata sendiri. TIDAK ada badge statis shields.io.
- LICENSE (1.103 byte) — teks MIT standar, baris pertama "SPDX-License-Identifier: MIT", Copyright (c) 2026 Junior-Coding-ID.
- PROMPT.md — satu pesan user verbatim dari sesi build ini (untuk bundle).
- BUKTI-SUBMIT.md — file ini.

## 4. Uji lokal (sesi ini, exec hanya menjalankan)

- `python3` hitung entry.txt: 136 karakter / 136 byte, ASCII murni, 1 baris, tanpa newline akhir, cocok persis dengan teks pemenang.
- `node main.ts` 2x: jalan bersih ("Wrote 136 characters to /output/entry.txt."), output run-1 dan run-2 byte-identik (cmp), output == entry.txt byte-identik (cmp), /output/entry.txt = 136 karakter.
- `grep -cE 'process\.cwd|__dirname|argv\[2\]|Deno|rmSync'` pada main.ts + entry.txt + README.md: 0 match di semua file.
- `grep -c 'shields.io'` pada README.md: 0 match.
- sha256: entry.txt `72dd7fb2fd272cd35826751aef1407a48f6a5f27c2a323e4959615c065bbf9e8`; main.ts `86e17c9e8175e57f72ecc0cb6c9dc8e11bfc7969ce5a6ea278706fd18acb4eaa`.
- git: init + commit `a0a6f03` (file build), lalu commit susulan BUKTI + PROMPT; `git status --porcelain` kosong (bersih).

## 5. Yang belum dilakukan (tangan parent — JANGAN dari sesi ini)

- Buat repo GitHub BARU `Junior-Coding-ID/tab-to-steal-pitch` (nama ini yang dipakai badge rank/reward di README — kalau nama repo berbeda, badge 404 dan README harus diedit).
- Upload entry.txt + README.md + main.ts + LICENSE (+ PROMPT.md/BUKTI-SUBMIT.md bila perlu) ke repo itu → verifikasi clone/API → bundle sesi ini (PROMPT.md) → check lokal (harus lolos semua) → submit SEBELUM R2 tutup 2 Des 22:09 WIB.
- Kuota bounty hari ini: 1 submit (v1), total 1 — submit v2 ini adalah pengganti v1.
- TIDAK ada bundle/submit dari sesi ini.
