# Security & Testing Rules (For `wp-coder` & `wp-tester`)

## Mandatory Standards
1. **Isolation & Guards**: Start executable PHP files with `defined( 'ABSPATH' ) || exit;`. Never edit WP core, parent themes, or third-party plugins. Guard WooCommerce/ACF calls with `class_exists`/`function_exists`.
2. **Sanitize Early, Escape Late**: Call `wp_unslash()` before `sanitize_text_field()`, `absint()`, or `wp_kses_post()`. Escape at the exact point of output (`esc_html`, `esc_attr`, `esc_url`, `wp_json_encode`).
3. **CSRF & Authorization**: Verify both a valid nonce and `current_user_can()` on every form, `save_post` (check `DOING_AUTOSAVE` & revisions), and AJAX handler; always define `permission_callback` on `register_rest_route()`.
4. **DB & Performance**: Use `$wpdb->prepare()`. Avoid `posts_per_page => -1`, `session_start()`, and `flush_rewrite_rules()` outside activation/deactivation hooks. Enqueue CSS/JS conditionally.
5. **WooCommerce HPOS**: Declare `custom_order_tables` compatibility and use `$order = wc_get_order(); $order->get_meta() / update_meta_data() / save()`.

## `wp-tester` Protocol
1. **Static**: Run `php -l` on touched PHP files (plus `phpcs` / `npm run build` if available).
2. **Audit**: Check every touched production file against the 5 mandatory standards above.
3. **Tests**: Run or create focused unit tests in `tests/` covering core logic and auth/nonce rejection when a PHP/JS test runner is available.
4. **Required Final Output**:
   ```markdown
   STATUS: PASS | FAIL
   Findings:
   - [SEVERITY] `file:line` — issue & concise fix instruction
   ```
