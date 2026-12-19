# Buku Panduan Warvida

Situs statis untuk `webputih.pages.dev` — buku panduan dari proposal usaha Warvida.
Tanpa build step, tanpa dependensi: HTML, CSS, dan JavaScript saja.

## Struktur

```
.
├── index.html          # Seluruh isi buku panduan (8 bagian + lampiran Piagam)
├── 404.html            # Halaman error kustom
├── favicon.svg         # Ikon situs
├── _headers            # Header keamanan + cache (Cloudflare Pages)
├── assets/
│   ├── styles.css      # Tema terang/gelap, tata letak dokumen, gaya cetak
│   └── app.js          # Tema, daftar isi mobile, progress bar, scroll-spy
└── README.md
```

## Isi buku panduan

1. Ringkasan
2. Struktur pohon Warvida (diagram bonsai SVG + tabel peran)
3. Siklus pohon uang
4. Pembagian setoran (ilustrasi Rp10.000.000)
5. Peta jalan (5 tahap)
6. Risiko dan batasan
7. Lampiran: Piagam Warvida (Bab I–V, Pasal 1–12)
8. Penutup + kolom tanda tangan

## Menjalankan lokal

```bash
python3 -m http.server 8080
# buka http://localhost:8080
```

## Deploy

Repo ini terhubung ke project Cloudflare Pages `webputih` (branch `main`).
Setiap push ke `main` otomatis deploy ke https://webputih.pages.dev

Konfigurasi build:

| Setelan | Nilai |
|---|---|
| Framework preset | None |
| Build command | *(kosong)* |
| Build output directory | `/` |

Manual deploy tanpa Git:

```bash
npx wrangler pages deploy . --project-name=webputih
```

## Mengubah isi

| Yang ingin diubah | Di mana |
|---|---|
| Teks bagian / pasal piagam | `index.html`, cari `id="..."` bagian terkait |
| Warna tema | variabel `--accent`, `--accent-2`, `--gold` di `assets/styles.css` |
| Diagram bonsai | elemen `<svg class="bonsai">` di `index.html` |
| Daftar isi sidebar | `<ol class="toc">` di `index.html` |

## Cetak

Tombol **Cetak / PDF** di kanan atas memakai gaya `@media print` — sidebar, topbar,
dan progress bar disembunyikan, tabel serta diagram tidak terpotong antar halaman.

## Catatan

Dokumen internal. Bukan penawaran investasi dan tidak menjanjikan keuntungan.
