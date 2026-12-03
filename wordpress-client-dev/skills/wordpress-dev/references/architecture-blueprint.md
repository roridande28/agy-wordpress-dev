# Compact Architecture Blueprint (For `wp-architect`)

Produce a concise, actionable technical specification (max 50–80 lines) covering:

1. **Scope & Placement**: Feature summary, locked Grill-Me decisions, plugin/child-theme path, PHP namespace, function/meta prefix, and text domain.
2. **File Map**: Exact files to create or modify with a 1-line responsibility per file.
3. **Data Contract**: CPT/taxonomy/meta/option slugs, `register_post_meta` / `dbDelta` schema, or WooCommerce `$order` meta keys (HPOS).
4. **Hooks, Endpoints & Assets**: Consumed/exposed actions & filters, REST/AJAX routes + `permission_callback`, and conditional `wp_enqueue_scripts` rules.
5. **Security & Test Plan**: Capability checks, nonces, input sanitizers, late output escapers, and 3–5 core test scenarios for `wp-tester`.
