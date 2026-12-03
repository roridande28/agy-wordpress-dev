# WordPress Routing (Token-Lean)

Saat mengerjakan fitur/halaman WordPress atau berada di workspace WordPress (`wp-content/`, `functions.php`, `theme.json`, plugin PHP):
1. Muat skill `wordpress-dev` terlebih dahulu.
2. Baca `.agents/wp-context.md` jika ada (jangan scan ulang seluruh `wp-content/`).
3. Selalu tanya kebutuhan dengan **Grill-Me singkat** (`ask_question`) sebelum coding, lalu pilih **Lite Mode** (tanpa subagent, untuk landing page/UI/tweak) atau **Full Mode** (Architect -> Coder -> Tester, khusus fitur backend/WooCommerce kompleks).
4. Jangan pernah mengedit WordPress core, parent theme, atau plugin pihak ketiga secara langsung.
