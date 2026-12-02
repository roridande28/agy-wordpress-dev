# WordPress Architecture Blueprint Template

The **`wp-architect`** subagent must produce a clear, concrete, implementation-ready specification following this exact structure before **`wp-coder`** writes a single line of feature code.

---

## 1. Feature Summary & Scope Lock
- **Goal**: 2–3 sentences describing the client customization and business outcome.
- **Locked Decisions**: Bullet summary of the user's Phase 1 Grill-Me choices.
- **Target Location & Upgrade Safety**:
  - Exact target root (e.g., `wp-content/plugins/<client-slug>-<feature>/` or child theme path).
  - Confirmation that zero WordPress core, parent theme, or third-party plugin files are modified directly.
- **Namespace & Prefix Convention**:
  - PHP Namespace (e.g., `ClientName\FeatureName\...`, PSR-4 or clean `includes/` class map).
  - Global function/hook/option/meta prefix (e.g., `client_feat_`) and text domain (`client-feat`).

## 2. File & Directory Map
Provide the exact tree of files to create or edit, with a one-line responsibility for each file:

```text
<plugin-or-theme-slug>/
├── <plugin-slug>.php              # Bootstrap, headers, ABSPATH guard, lifecycle hooks, HPOS declaration
├── uninstall.php                  # Safe cleanup (respecting data-retention setting)
├── src/
│   ├── Plugin.php                 # Hook registrar / service container
│   ├── Admin/...                  # Settings, meta boxes, admin columns
│   ├── Frontend/...               # Blocks, shortcodes, template hooks, assets
│   └── Rest/...                   # WP_REST_Controller endpoints
├── assets/                        # JS/CSS (built or vanilla, versioned via filemtime/asset.php)
└── tests/                         # PHPUnit / WP_UnitTestCase & JS test specs
```

## 3. Data Model & Storage Contract
- **Post Types / Taxonomies / Meta Keys / Options / Custom Tables**:
  - Exact slugs (respecting WordPress length limits: CPT slug <= 20 chars, taxonomy <= 32 chars, option names <= 191 chars).
  - Data types, `register_post_meta` / `register_setting` schemas (`type`, `single`, `show_in_rest`, `sanitize_callback`, `auth_callback`).
  - If custom table: exact `CREATE TABLE` SQL compatible with `dbDelta()` + `db_version` option for future migrations + index plan.
  - If WooCommerce Orders: exact `$order->get_meta()` keys and HPOS compatibility declaration.

## 4. WordPress Hooks, Filters, Blocks & Endpoints
- **Actions & Filters Consumed**: Exact hook names, priorities, accepted args, and why that hook was chosen.
- **Custom Actions & Filters Exposed**: Extensibility hooks (`do_action`, `apply_filters`) for future client customizations.
- **REST API / AJAX Endpoints** (if any):
  - Route namespace (`<slug>/v1/...`), HTTP methods, `args` validation/sanitization schema, and exact `permission_callback`.
- **Assets Strategy**:
  - Conditional enqueueing logic (only enqueue CSS/JS on screens/blocks that actually render the feature—never globally across every admin or frontend page unless required).

## 5. Security Threat Model
Explicitly map every trust boundary:
- **Authentication & Authorization**: Exact `current_user_can( '<capability>' )` checks for every write/read action.
- **CSRF Protection**: Nonce action & field names for forms/AJAX (`wp_nonce_field`, `check_admin_referer`, `check_ajax_referer`), or `X-WP-Nonce` + `permission_callback` for REST.
- **Input Sanitization**: Exact WordPress sanitizer per input field.
- **Output Escaping**: Context-specific late escaping (`esc_html`, `esc_attr`, `esc_url`, `wp_kses_post`, `wp_json_encode`).
- **Database Queries**: Confirmation of `$wpdb->prepare()` or `WP_Query` / `WC_Order_Query` parameterization (avoid slow unbound `meta_query` without indexes; set `no_found_rows => true` when pagination isn't needed).

## 6. Test & Verification Plan (Contract for `wp-tester`)
List the concrete test cases `wp-tester` must verify:
1. **Happy-path unit/integration scenarios**
2. **Unauthorized / invalid-nonce / malformed-input rejection tests**
3. **Edge cases** (empty states, missing plugin dependencies like WooCommerce/ACF deactivated gracefully without fatal error, caching/multisite/uninstall behavior)
