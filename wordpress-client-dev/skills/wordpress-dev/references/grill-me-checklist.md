# Grill-Me Discovery Checklist for WordPress Client Customizations

Your goal in **Phase 1** is to think like a seasoned WordPress agency tech lead interviewing a client or PM before scoping a sprint. Clients describe the *happy path*; your job is to uncover the hidden WordPress traps in **1 crisp round of 3–5 questions** using `ask_question`.

## Rules for Great Grill-Me Questions

1. **Always inspect the workspace first (Phase 0)** so you don't ask "Do you use WooCommerce?" when `wp-content/plugins/woocommerce` is right there. Instead ask: *"I see WooCommerce is installed—should this custom field work on the modern WooCommerce Checkout Block, Classic `[woocommerce_checkout]`, or both?"*
2. **Always put `(Recommended)` first** with a concrete, upgrade-safe default and a 5-word reason why.
3. **Pick only the 3–5 questions that actually matter** for the requested feature from the categories below—never dump irrelevancies.

---

## 1. Architecture Placement & Upgrade Safety

*Ask when it isn't obvious where the customization should live:*
- **Plugin vs. Child Theme**:
  - *(Recommended)* **Dedicated custom plugin** (`wp-content/plugins/<client>-core/`) — best for CPTs, shortcodes, REST APIs, cron jobs, WooCommerce business logic, and custom blocks so switching themes never breaks or orphans client data.
  - **Child theme / Custom theme** — only for pure visual styling, `theme.json` tokens, or theme-specific template partials.
  - **MU-Plugin (`wp-content/mu-plugins/`)** — when client admins must not be able to accidentally deactivate critical business logic.
- **Lifecycle & Deactivation**:
  - Should deactivating or uninstalling keep client data safe in the database *(Recommended for client work)*, or provide an opt-in "Delete all data on uninstall" toggle?

---

## 2. Data Model, Scale & Admin UX

*Ask when the feature stores or edits structured data:*
- **Storage Strategy**:
  - **Custom Post Type + Post Meta / Taxonomies** *(Recommended for <20k editorial items needing revisions, capabilities, or REST/Block support)*.
  - **Options API / Settings Page** *(Recommended for global site/client configuration)*.
  - **Custom Database Table (`dbDelta`)** *(Recommended for high-volume logs, analytics, bookings, or complex relational queries where `wp_postmeta` joins will bottleneck)*.
- **Admin Editing Experience**:
  - Native WordPress Settings API / Meta Boxes vs. **ACF Pro Field Groups (registered via PHP / Local JSON)** vs. **Gutenberg PluginDocumentSettingPanel**.
- **Roles & Permissions**:
  - Who can view, create, edit, or export this? (`Administrator` only, `Editor`, `Shop Manager`, or a custom client role/capability?)

---

## 3. Frontend Delivery, Theme & Caching Compatibility

*Ask when the feature renders UI to site visitors:*
- **Integration Surface**:
  - **Custom Gutenberg Block (`block.json` + `@wordpress/scripts` or dynamic `render.php`)** *(Recommended for Block/FSE themes and modern editors)*.
  - **Shortcode / PHP Action Hook** *(Recommended for Classic themes or page builders like Elementor/Divi/Bricks)*.
  - **ACF Block** *(Recommended when ACF Pro is already active in the client's stack)*.
- **Full-Page Caching & Dynamic State**:
  - Will this page sit behind aggressive page caching (WP Rocket, Cloudflare APO, Nginx FastCGI, Kinsta/WP Engine cache)?
  - If personalized per-user/cart/session, should dynamic fragments hydrate via **REST API / Interactivity API** rather than PHP `$_SESSION` or uncached page loads? *(Never use PHP `session_start()` in WordPress!)*

---

## 4. WooCommerce Client Customizations (When Applicable)

*Always probe these gotchas on WooCommerce requests:*
- **Checkout & Cart Surface**:
  - **WooCommerce Cart & Checkout Blocks** (`woocommerce_store_api_*` / `register_checkout_fields` / SlotFill) vs. **Classic Shortcode Checkout** (`woocommerce_checkout_fields` / PHP hooks) vs. supporting **both**.
- **Order Storage (HPOS)**:
  - Always enforce **High-Performance Order Storage (HPOS)** (`$order->get_meta()`, `$order->update_meta_data()`, `$order->save()` — never `get_post_meta( $order_id )`), and declare compatibility via `\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true )`.
- **Downstream Effects**:
  - Should custom checkout/product data also appear in **Admin Order Details**, **Customer Order Emails**, **My Account**, and **Refunds/Invoices/Webhooks**?

---

## 5. External Integrations, Performance & Failure Modes

*Ask when integrating CRMs, ERPs, payment gateways, or heavy processing:*
- **Sync vs. Async Execution**:
  - Run asynchronously in background via **Action Scheduler** *(Recommended if WooCommerce is present or reliability matters)* / **WP-Cron** vs. synchronous `wp_remote_post()` during user request.
- **Failure & Retry Handling**:
  - What happens when the 3rd-party API times out or returns `429`/`500`? (Retry queue + admin notice/log vs. block user submission with friendly error?)
- **Credentials Management**:
  - Store API keys via environment constants in `wp-config.php` (`defined('CLIENT_API_KEY')`) with encrypted/masked admin fallback—never hardcoded in versioned files.
