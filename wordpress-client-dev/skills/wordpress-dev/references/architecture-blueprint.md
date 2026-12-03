# Compact Architecture Blueprint (Untuk `wp-architect`)

Hasilkan spesifikasi padat (maks. 50–80 baris) mencakup:

1. **Scope & Penempatan**: Ringkasan fitur, keputusan Grill-Me, lokasi plugin/child-theme, namespace PHP, prefix fungsi/meta, text domain.
2. **Peta File**: Daftar file yang dibuat/diubah beserta tanggung jawab 1 baris per file.
3. **Kontrak Data**: Slug CPT/taxonomy/meta/option, skema `register_post_meta` / `dbDelta`, atau meta `$order` WooCommerce (HPOS).
4. **Hooks, Endpoint & Aset**: Action/filter yang dipakai, route REST/AJAX + `permission_callback`, dan kondisi `wp_enqueue_scripts`.
5. **Security & Test Plan**: Capability check, nonce, sanitizer input, late escaper output, serta 3–5 skenario test utama untuk `wp-tester`.
