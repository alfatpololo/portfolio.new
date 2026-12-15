# Design reference — galihrizal.framer.website

Catatan desain yang diekstrak dari CSS situs contoh (15 Des 2026).
Situsnya tidak menyediakan `design.md`; nilai di bawah diambil dari HTML.

## Font

- Heading: `Manrope`
- Body: `DM Sans`
- Fallback: `Inter`

Skala ukuran teks yang dipakai: 40, 32, 24, 20, 17, 16, 15, 14, 13, 12, 11 px.

## Warna (tema gelap)

| Peran | Nilai |
| --- | --- |
| Background | `#000000` / `#0c0c0c` |
| Surface / kartu | `#1f1f1f` |
| Surface transparan | `rgba(255, 255, 255, 0.04)` |
| Teks utama | `#ffffff` |
| Teks redup | `#828282` |
| Border | `#363636` |
| Aksen utama | `#4ADE80` |
| Aksen kuning | `#d6af42` |
| Aksen biru | `#578cff` |
| Aksen ungu | `#a73ebc` |
| Aksen oranye | `#ff7e57` |
| Merah | `#f53535` |

Tema terang juga ada (background `#fff`, teks `#000`).

## Bentuk dan jarak

- Radius pill (tombol, tag): `999px`
- Radius kartu: `12px` dan `10px`
- Radius blok besar: `40px`
- Overlay gelap di gambar: `linear-gradient(to top, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 60%)`
- Navigasi: satu halaman, anchor `#about`, `#work`, `#contact`

## Struktur halaman

- Beranda: hero → Projects (kartu berlabel tipe project) → My Workflow → About → Contact
- Tiap kartu project link ke halaman case study sendiri
- Case study: Masalah, Solusi, Hasil → 01 Context, 02 Problem, 03 Tantangan, 04 Benchmark, 05 User Flow, 06 Keputusan Desain, 07 Desain Final, 08 Hasil → kutipan → link project berikutnya

## Catatan

Nilai ini hasil baca CSS. Posisi, animasi, dan tampilan visual tidak ikut terekstrak.
