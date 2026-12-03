# Security & Testing Rules (Untuk `wp-coder` & `wp-tester`)

## Standar Wajib
1. **Isolasi & Guard**: Awali file PHP dengan `defined( 'ABSPATH' ) || exit;`. Jangan edit WP core, parent theme, atau plugin pihak ketiga. Cek `class_exists`/`function_exists` sebelum panggil API WooCommerce/ACF.
2. **Sanitize Early, Escape Late**: `wp_unslash()` sebelum `sanitize_text_field()`, `absint()`, `wp_kses_post()`. Escape tepat saat output (`esc_html`, `esc_attr`, `esc_url`, `wp_json_encode`).
3. **CSRF & Akses**: Wajib cek nonce + `current_user_can()` di setiap form, `save_post` (cek `DOING_AUTOSAVE` & revision), dan AJAX; wajib isi `permission_callback` di `register_rest_route()`.
4. **DB & Performa**: Gunakan `$wpdb->prepare()`. Hindari `posts_per_page => -1`, `session_start()`, dan `flush_rewrite_rules()` di luar activation hook. Enqueue CSS/JS hanya di halaman yang membutuhkan.
5. **WooCommerce HPOS**: Deklarasikan kompatibilitas `custom_order_tables` dan gunakan `$order = wc_get_order(); $order->get_meta() / update_meta_data() / save()`.

## Protokol `wp-tester`
1. **Static**: Jalankan `php -l` (dan `phpcs` / `npm run build` jika tersedia).
2. **Audit**: Cek setiap file yang diubah terhadap 5 standar wajib di atas.
3. **Test**: Jalankan/tulis unit test fokus pada logika inti & penolakan akses/nonce jika PHP/PHPUnit tersedia.
4. **Output Akhir Wajib**:
   ```markdown
   STATUS: PASS | FAIL
   Findings:
   - [SEVERITY] `file:line` — masalah & instruksi perbaikan singkat
   ```
