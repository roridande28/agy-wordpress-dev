# WordPress Client Development (`wordpress-client-dev` v1.1.0)

Plugin Antigravity yang dioptimalkan agar **hemat token** untuk pengerjaan proyek klien WordPress:

- **`.agents/wp-context.md`**: Konteks proyek persisten (~40 baris) agar AI tidak perlu scan ulang `wp-content/` setiap sesi.
- **Grill-Me Singkat**: 2–4 pertanyaan terarah sebelum menulis kode.
- **Lite Mode (0 Subagent)**: Untuk **Landing Page**, UI/CSS, dan page template — langsung dikerjakan oleh 1 agent tanpa overhead multi-agent.
- **Full Pipeline (`wp-architect` -> `wp-coder` -> `wp-tester`)**: Khusus fitur backend kompleks, custom database, REST API, dan transaksi WooCommerce HPOS.
