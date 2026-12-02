# WordPress Security, Coding Standards & Testing Protocol

Both **`wp-coder`** (during implementation) and **`wp-tester`** (during verification) must enforce every item in this protocol.

---

## Part 1: Non-Negotiable WordPress Security & Quality Rules

1. **Direct Access Guard**: Every PHP file executing logic or outputting markup must guard against direct web access (`defined( 'ABSPATH' ) || exit;` at the top after `declare(strict_types=1);` / `namespace`).
2. **Graceful Dependency Checks**: If customizing a third-party plugin (WooCommerce, ACF, Elementor, Gravity Forms), check that it is active (`class_exists( 'WooCommerce' )`, `function_exists( 'acf_add_local_field_group' )`, or `Plugins Loaded` hook / `Requires Plugins:` header in WP 6.5+) before calling its APIs—**never cause a WSOD (fatal error) if the parent plugin is deactivated**.
3. **Sanitize Early, Escape Late**:
   - Always `wp_unslash()` superglobals (`$_POST`, `$_GET`, `$_REQUEST`) **before** sanitizing (`sanitize_text_field( wp_unslash( $_POST['field'] ) )`).
   - Never trust `$_SERVER['REQUEST_URI']` or `$_SERVER['PHP_SELF']` unescaped.
   - Escape **at the exact point of output** (`esc_html()`, `esc_attr()`, `esc_url()`, `esc_textarea()`, `wp_kses_post()`), even if the value came from the database or options table.
   - For translatable strings, combine escaping + i18n (`esc_html__()`, `esc_html_e()`, `esc_attr__()`).
4. **CSRF & Capability Enforcement**:
   - Every form handler, admin action, meta box save (`save_post`), and `wp_ajax_*` handler must verify **both** a valid nonce AND `current_user_can()`.
   - Every `save_post` hook must bail on `DOING_AUTOSAVE`, `wp_is_post_revision()`, and wrong `post_type`.
   - Every `register_rest_route()` must define an explicit `permission_callback` (use `__return_true` **only** for intentionally public read/webhook endpoints, and verify webhook HMAC signatures when applicable).
5. **SQL & Performance Safety**:
   - Any raw `$wpdb` query with variables must use `$wpdb->prepare()` with `%s`, `%d`, `%f`, or `%i` (WP 6.2+ identifier placeholder).
   - Never run `posts_per_page => -1` on unbounded tables; set sensible upper bounds and `no_found_rows => true` / `fields => 'ids'` where appropriate.
   - Never call `flush_rewrite_rules()` on `init`! Call it **only** inside activation/deactivation hooks (after registering the CPT/rewrite rule).
   - Never call `session_start()` in WordPress (breaks Varnish/Cloudflare/REST loopback).
6. **WooCommerce Modern Compatibility (When Applicable)**:
   - Declare HPOS compatibility on `before_woocommerce_init` using `\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', $plugin_file, true )`.
   - Read/write order data strictly via `$order = wc_get_order( $id ); $order->get_meta(...) / $order->update_meta_data(...) / $order->save();` — never `get_post_meta` / `update_post_meta` on orders.

---

## Part 2: Verification Protocol for `wp-tester`

`wp-tester` must execute the following layers in order and report results clearly:

### Layer 1: Syntax & Static Standards
1. **PHP Syntax Lint**: Run `php -l <file>` across every created/modified `.php` file (if `php` is on `PATH`).
2. **WordPress Coding Standards (`phpcs`)**:
   - Check if `vendor/bin/phpcs` or global `phpcs` exists (`phpcs -i` to check for `WordPress` / `WordPress-Core` / `WordPress-Extra` / `WordPress-VIP-Go`).
   - Run `phpcs` against touched PHP files if available.
3. **JS/Block Build Check** (if JS/TS or Gutenberg blocks were added):
   - Check `package.json` scripts (`npm run build`, `npm run lint:js`, `npm test`) and verify compilation succeeds cleanly with generated `.asset.php` files.

### Layer 2: Manual Line-by-Line Security & Lifecycle Audit
Even when linters pass (or when `phpcs` isn't installed), `wp-tester` **must read every touched file** and verify:
- [ ] `ABSPATH` check present
- [ ] `wp_unslash()` + appropriate `sanitize_*()` on every superglobal/request input
- [ ] Late escaping (`esc_*` / `wp_kses_*`) on every echoed variable
- [ ] Nonce verification + `current_user_can()` on every state-changing endpoint/hook
- [ ] `save_post` guards (`DOING_AUTOSAVE`, revision, capability, nonce)
- [ ] `$wpdb->prepare()` on all custom SQL; no unbounded `-1` queries or `flush_rewrite_rules()` on `init`
- [ ] Third-party plugin dependency guards (no fatal errors if WooCommerce/ACF is inactive)
- [ ] Conditional asset enqueueing & valid text domain on all `__() / _e()` strings
- [ ] WooCommerce HPOS & Block Checkout compliance (if applicable)

### Layer 3: Automated Tests & Smoke Execution
1. **Existing Test Suite**: Detect `phpunit.xml` / `phpunit.xml.dist`, `composer.json` test scripts, `.wp-env.json`, `jest.config.*`, or WP-CLI (`wp`).
2. **Write / Update Focused Unit or Integration Tests**:
   - Write targeted tests covering:
     - Core business logic & edge cases from the Architecture Blueprint
     - Security rejection cases (unauthorized user, invalid nonce, invalid input sanitization)
   - If full `WP_UnitTestCase` bootstrap isn't configured in the client repo, write clean unit tests using Brain Monkey / PHPUnit mocks (if installed) or pure isolated PHP unit test harnesses / `WP-CLI` `eval-file` verification scripts in `tests/` so core logic is genuinely executed and verified.
3. **Execute Available Runners**: Run `vendor/bin/phpunit`, `phpunit`, `npx wp-env run tests-cli ...`, `npm test`, or `php tests/...` as available in the environment.

---

## Part 3: Required `wp-tester` Output Format

`wp-tester` must end its report with this exact structured block so the coordinator can automate the fix loop:

```markdown
## Verification Verdict
STATUS: PASS | FAIL

### Layer Summary
- Syntax & Build: PASS | FAIL | SKIPPED (reason)
- Coding Standards (PHPCS): PASS | FAIL | SKIPPED (reason)
- Security & WP Lifecycle Audit: PASS | FAIL
- Automated Tests: PASS | FAIL | PARTIAL (reason)

### Findings Requiring Fixes (Empty if PASS)
1. **[CRITICAL|HIGH|MEDIUM] `<file_path>:<line>`** — <Exact defect>
   - **Required Fix**: <Concrete fix instruction for `wp-coder`>
```
