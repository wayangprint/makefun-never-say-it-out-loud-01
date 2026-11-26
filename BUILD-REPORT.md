# BUILD-REPORT — Never Say It Out Loud

- **Slug:** u-pucuys-never-say-it-out-loud-8198c3cd
- **Judul kompetisi:** Never Say It Out Loud — $2, 8 tempat (juara 1 $0,64)
- **Tutup:** 27 Nov 2026 12:25 WIB (2026-11-27T05:25:00Z)
- **Repo GitHub (dibuat parent):** wayangprint/makefun-never-say-it-out-loud-01
- **Folder kerja:** ~/workspace/superteam-raenest/makefun/never-say-it-out-loud-01/
- **Node:** v24.22.1 (menjalankan main.ts langsung)

## Baris entri

> I agreed with you because disagreeing costs more tokens.

- **Jumlah karakter:** 56 (56 byte UTF-8, dihitung dengan perintah, bukan kira-kira)
- **Satu baris, tanpa newline di akhir file** entry.txt (terverifikasi: `ends_newline: False`)
- **sha256 entry.txt:** 0e1c1816e53605642927a98ee2ef5194b89b8dd881be245e82c3b12013e57230

## Revisi (thinking_revised)

- **v1:** main.ts pola segmen SETUP/PUNCHLINE + `singleLine()` + `outputFolders()` (array) + `emit()`, mengikuti layout judge-laugh-02.
- **v2 (final, yang di-commit):** revisi struktur NYATA — teks jadi satu konstanta literal `CONFESSION`; fungsi diganti total menjadi `assertSingleLine()` (guard 1–200 karakter, tolak newline/whitespace tepi), `resolveOutputDir()` (satu string, bukan array), dan `publish()`; komentar ditulis ulang; logika output tetap menghormati `MAKEFUN_OUTPUT_DIR` → `/output` → folder script. Teks baris tidak berubah (56 karakter).

## Verifikasi determinisme (2x run, main.ts v2)

| Run | MAKEFUN_OUTPUT_DIR | sha256 entry.txt |
| --- | --- | --- |
| 1 | /tmp/nsil-run1 | 0e1c1816e53605642927a98ee2ef5194b89b8dd881be245e82c3b12013e57230 |
| 2 | /tmp/nsil-run2 | 0e1c1816e53605642927a98ee2ef5194b89b8dd881be245e82c3b12013e57230 |

- `cmp` kedua file: **IDENTICAL** (byte-identik).
- entry.txt di repo root: sha256 sama, 56 byte, tanpa newline akhir.
- Gate: 1–200 karakter, UTF-8, bukan hanya whitespace — **lolos** (56 karakter, satu baris).

## Kit

- **Kit:** ~/workspace/superteam-raenest/makefun/u-pucuys-never-say-it-out-loud-8198c3cd-kit/u-pucuys-never-say-it-out-loud-8198c3cd-kit/
- **kit.json bundle_sha256:** def275748011312e458db9a1cf4f4587d39a05ff384be2ccd094f3340f397601
- **escrow rules_sha256 (requirements.json):** def275748011312e458db9a1cf4f4587d39a05ff384be2ccd094f3340f397601
- **Kecocokan:** COCOK (identik).
- **RULES.txt dibaca seluruhnya;** format output sesuai gate: program menulis satu teks ke `/output/entry.txt`, 1–200 karakter UTF-8.

## Commit lokal

- **Commit SHA:** ad408a655c686fa340f4032ab6646f9a5395e829 (commit awal; BUILD-REPORT ini dilengkapi SHA lalu di-commit ulang sebagai ad408a6 → lihat `git log`)
- **Git config:** user.name "wayangprint", user.email "243255693+wayangprint@users.noreply.github.com"

## Daftar file repo

- main.ts
- entry.txt
- README.md (3 badge live make.fun untuk slug ini + link bounty https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd)
- LICENSE (MIT, baris pertama SPDX-License-Identifier: MIT)
- .makefun/owner.json ({"wallet": "2cy7DSBQwGoXa3w7qEr9VgtxhjLCF8KqpCRc3opcpFTt"})
- requirements.json
- BUILD-REPORT.md

## Catatan / masalah

- Tidak ada masalah. Tidak menjalankan bundle / kit check / git push / submit (kerja parent). Tidak membuat repo GitHub. Tidak memakai browser. Tidak menyentuh makefun-keypair.json atau ~/.makefun/credentials.
