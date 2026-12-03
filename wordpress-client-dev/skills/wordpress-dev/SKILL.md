---
name: wordpress-dev
description: >-
  Token-efficient WordPress client development workflow. Always starts with a
  focused Grill-Me interview and persistent .agents/wp-context.md, then routes
  simple UI/landing pages to single-agent Lite Mode (low token) and complex
  plugins/WooCommerce features to the Architect -> Coder -> Tester pipeline.
---

# WordPress Development Workflow (Token-Lean)

Minimize token usage by **reusing cached project context** and **only spawning subagents when architectural complexity warrants it**.

---

## Step 0: Load or Create Project Context (Skip Repeated Repo Scans)

1. Check whether `.agents/wp-context.md` exists in the workspace:
   - **If PRESENT**: Read `.agents/wp-context.md` only. **Do NOT** re-scan `wp-content/` except for the specific target files you need to read or edit.
   - **If MISSING** (and the workspace is a WordPress project): Run one quick scan of `wp-content/themes`, `wp-content/plugins`, and `theme.json`/`style.css`, then create `.agents/wp-context.md` using [wp-context-template.md](./references/wp-context-template.md).

---

## Step 1: Focused Grill-Me Discovery (`ask_question` — Mandatory First Step)

Before planning or writing code (unless the user explicitly asks to skip questions), ask **2–4 high-leverage questions** via `ask_question` with `(Recommended)` options placed first:

- **For Landing Pages / UI / Themes**:
  1. **Delivery format**: Child Theme PHP Page Template / Gutenberg Block Pattern (`theme.json`) / Custom HTML+CSS / Page Builder (Elementor/Bricks)?
  2. **Section flow & conversion goal**: Key sections (e.g., Hero, Benefits, Services/Pricing, Testimonials, FAQ, CTA) and primary CTA destination (WhatsApp, Lead Form, Checkout)?
  3. **Visual direction**: Reuse brand tokens in `wp-context.md` or apply a new palette/reference style?
- **For Custom Plugins / Backend / WooCommerce**:
  - Read [grill-me-checklist.md](./references/grill-me-checklist.md) and clarify code placement (custom plugin vs. child theme), user role permissions, and data/checkout edge cases.

---

## Step 2: Select Execution Mode (Lite vs. Full)

Route automatically based on task complexity—never spawn subagents for simple visual or template work:

### Mode A — LITE MODE (0 Subagents | Maximum Token Savings)
*Use for: **Landing Pages**, UI sections, CSS styling, page templates, simple shortcodes, or small tweaks.*
1. **Do NOT invoke subagents** (`wp-architect`/`wp-coder`/`wp-tester`) and **do NOT read** backend reference files.
2. Post a **Mini-Spec (5–7 bullets)** in chat (target files, section breakdown, CSS/JS approach) and proceed directly to implementation unless the user requested a plan review pause.
3. **Implement Directly**:
   - Reuse CSS variables / `theme.json` tokens from `wp-context.md`, write semantic mobile-first HTML5, and add `loading="lazy"` on below-the-fold media.
   - Enqueue CSS/JS conditionally (`is_page_template()` / `is_page()`), include `defined( 'ABSPATH' ) || exit;`, and escape all dynamic output (`esc_html`, `esc_url`, `esc_attr`).
4. **Quick Verify**: Run `php -l` on touched PHP files (if `php` is available) and update `.agents/wp-context.md` if new design tokens or templates were introduced.

### Mode B — FULL PIPELINE (Subagents: Architect -> Coder -> Tester)
*Use ONLY for: **Complex custom plugins**, **WooCommerce** checkout/order logic, custom database tables (`dbDelta`), authenticated REST/AJAX endpoints, or 3rd-party API integrations.*
1. **Architect**: Invoke `wp-architect` with the Grill-Me answers + `.agents/wp-context.md` contents (following [architecture-blueprint.md](./references/architecture-blueprint.md)). **Present the blueprint and pause for user approval.**
2. **Coder**: Once approved, invoke `wp-coder` with the blueprint + `.agents/wp-context.md` (enforcing [security-and-testing.md](./references/security-and-testing.md)).
3. **Tester**: Invoke `wp-tester` to run `php -l`/`phpcs`, audit WordPress security/HPOS compliance, and run focused tests. If `STATUS: FAIL`, forward findings to `wp-coder` (`send_message`) and re-verify with `wp-tester` until `STATUS: PASS` (up to 3 iterations).
