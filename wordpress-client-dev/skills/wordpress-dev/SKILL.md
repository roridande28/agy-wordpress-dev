---
name: wordpress-dev
description: >-
  Token-efficient WordPress client development workflow. Always starts with a
  focused Grill-Me interview and persistent .agents/wp-context.md, then routes
  simple UI/landing pages to single-agent Lite Mode (low token) and complex
  plugins/WooCommerce features to the Architect -> Coder -> Tester pipeline.
---

# WordPress Development Workflow (Token-Lean)

Hemat token dengan **membaca konteks tersimpan** dan **hanya memakai subagent ketika kompleksitasnya benar-benar butuh**.

---

## Step 0: Load / Buat Project Context (Anti-Boros Scan)

1. Cek apakah `.agents/wp-context.md` sudah ada di workspace:
   - **Jika ADA**: Baca `.agents/wp-context.md` saja. **JANGAN** scan ulang seluruh `wp-content/` kecuali membaca file spesifik yang akan diedit.
   - **Jika BELUM ADA** (dan workspace berisi project WordPress): Lakukan 1 kali cek cepat (`wp-content/themes`, `wp-content/plugins`, `theme.json`/`style.css`), lalu buat `.agents/wp-context.md` mengacu pada [wp-context-template.md](./references/wp-context-template.md).

---

## Step 1: Grill-Me Singkat (`ask_question` — Wajib di Awal)

Sebelum membuat rencana atau kode (kecuali user minta langsung eksekusi), ajukan **2–4 pertanyaan tajam** via `ask_question` dengan opsi `(Recommended)` di urutan pertama:

- **Untuk Landing Page / UI / Theme**:
  1. **Output teknis**: Template PHP Child Theme / Block Pattern Gutenberg (`theme.json`) / HTML+CSS custom / Elementor?
  2. **Struktur & Konversi**: Urutan section (mis. Hero, Problem/Benefit, Produk/Layanan, Testimoni, FAQ, CTA) & tujuan tombol CTA (WhatsApp, Form, Checkout)?
  3. **Visual & Aset**: Ikuti brand token dari `wp-context.md` atau ada palet warna/referensi baru?
- **Untuk Plugin / Backend / WooCommerce**:
  - Baca [grill-me-checklist.md](./references/grill-me-checklist.md) lalu tanyakan penempatan kode (plugin vs child theme), hak akses role, dan edge-case data/checkout.

---

## Step 2: Pilih Mode Eksekusi (Lite vs. Full)

Pilih mode secara otomatis berdasarkan skala tugas (jangan panggil subagent untuk tugas ringan!):

### Mode A — LITE MODE (0 Subagent | Hemat Token Maksimal)
*Gunakan untuk: **Landing Page**, section UI, styling CSS, page template, shortcode sederhana, atau revisi kecil.*
1. **Jangan panggil subagent** (`wp-architect`/`wp-coder`/`wp-tester`) dan **jangan baca** file referensi backend.
2. Tulis **Mini-Spec (5–7 bullet)** di chat (file target, daftar section, aset CSS/JS) — langsung lanjutkan implementasi kecuali user meminta review plan dulu.
3. **Implementasi Langsung**:
   - Gunakan CSS ringan/variables dari `theme.json` atau child theme, semantic HTML5, responsive mobile-first, gambar `loading="lazy"`.
   - Enqueue CSS/JS secara kondisional (`is_page_template()` / `is_page()`), gunakan `ABSPATH` guard dan late escaping (`esc_html`, `esc_url`, `esc_attr`).
4. **Quick Verify**: Jalankan `php -l` (jika menyentuh file PHP) dan periksa kerapian kode. Update `.agents/wp-context.md` bila ada token warna/template penting baru.

### Mode B — FULL PIPELINE (Subagent Architect -> Coder -> Tester)
*Gunakan HANYA untuk: **Custom plugin kompleks**, alur checkout/order **WooCommerce**, tabel DB custom (`dbDelta`), REST API/AJAX dengan auth, atau integrasi API pihak ketiga.*
1. **Architect**: Panggil subagent `wp-architect` dengan jawaban Grill-Me + isi `.agents/wp-context.md` (format mengacu [architecture-blueprint.md](./references/architecture-blueprint.md)). **Tampilkan blueprint & tunggu persetujuan user.**
2. **Coder**: Setelah disetujui, panggil `wp-coder` dengan blueprint + isi `.agents/wp-context.md` (wajib patuhi [security-and-testing.md](./references/security-and-testing.md)).
3. **Tester**: Panggil `wp-tester` untuk cek `php -l`/`phpcs`, audit security/HPOS, dan jalankan test. Jika `STATUS: FAIL`, kirim temuan ke `wp-coder` (`send_message`) hingga `STATUS: PASS` (maks. 3 iterasi).
