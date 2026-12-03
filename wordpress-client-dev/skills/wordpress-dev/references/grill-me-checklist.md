# Grill-Me Checklist (Khusus Fitur Plugin / Backend / WooCommerce)

Pilih **hanya 3–4 pertanyaan paling relevan** dengan `ask_question` (taruh `(Recommended)` paling atas):

1. **Lokasi Kode**:
   - *(Recommended)* Custom plugin (`wp-content/plugins/<client>-core/`) untuk CPT, hooks, REST, atau logika bisnis agar aman saat ganti theme.
   - Child theme hanya untuk tampilan/template.
2. **Data & Admin UX**:
   - Simpan di mana? CPT + Post Meta (<20rb item) vs Options API (setting global) vs Custom Table `dbDelta` (data transaksi/log besar).
   - Input admin via Native Meta/Settings, ACF, atau Gutenberg sidebar? Role apa yang berhak akses (`manage_options`, `manage_woocommerce`)?
3. **WooCommerce (Jika Relevan)**:
   - Target Checkout: **Checkout Block** modern, **Classic Shortcode**, atau keduanya?
   - Data order tampil di mana saja (Admin Order, Email Customer, My Account)? *(Wajib HPOS CRUD `$order->get_meta()`).*
4. **Performa, Cache & Lifecycle**:
   - Apakah halaman di-cache penuh (Cloudflare/WP Rocket)? Jika konten dinamis per-user, muat via REST/AJAX (jangan `session_start()`).
   - Saat plugin di-uninstall: *(Recommended)* pertahankan data klien di DB.
