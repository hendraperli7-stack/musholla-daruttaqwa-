# Musholla Daruttaqwa

Website struktur pengurus dan laporan keuangan Musholla Daruttaqwa, Basirih Hilir.

Alamat: https://musholladaruttaqwa.hendraperli7.workers.dev

## Isi
- `index.js` — seluruh kode website (halaman + API laporan keuangan)
- `wrangler.jsonc` — pengaturan Cloudflare Worker (nama, penyimpanan KV `DATA`)

## Cara memperbarui
Ubah file `index.js` di GitHub lalu simpan (commit). Cloudflare akan otomatis memasang versi baru dalam 1–2 menit.

Kata sandi pengurus TIDAK disimpan di sini. Kata sandi diatur di Cloudflare:
Settings → Variables and secrets → `ADMIN` atau `ADMIN_PASSWORD`.

Kontak: musholladaruttaqwabasirihhilir@gmail.com
