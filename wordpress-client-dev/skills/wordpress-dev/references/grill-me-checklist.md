# Grill-Me Checklist (Plugins, Backend & WooCommerce)

Pick **only the 3–4 most relevant questions** for `ask_question` (always put `(Recommended)` first):

1. **Code Placement**:
   - *(Recommended)* Dedicated custom plugin (`wp-content/plugins/<client>-core/`) for CPTs, hooks, REST endpoints, and business logic so switching themes never breaks client data.
   - Child theme strictly for visual templates and styling.
2. **Data Storage & Admin UX**:
   - Where should data live? CPT + Post Meta (<20k editorial items) vs. Options API (global settings) vs. Custom `dbDelta` Table (high-volume logs/transactions).
   - Admin editing surface: Native Meta/Settings, ACF Pro, or Gutenberg sidebar? Which user capability controls access (`manage_options`, `manage_woocommerce`, custom)?
3. **WooCommerce (When Applicable)**:
   - Target checkout: Modern **Checkout Block**, **Classic Shortcode**, or both?
   - Where must custom order data appear (Admin Order view, Customer Emails, My Account)? *(Always enforce HPOS CRUD via `$order->get_meta()`).*
4. **Caching, Performance & Lifecycle**:
   - Is full-page caching active (Cloudflare/WP Rocket/Varnish)? Hydrate dynamic user/cart state via REST/AJAX (never `session_start()`).
   - On plugin uninstall: *(Recommended)* retain client data in the database unless explicitly purged.
