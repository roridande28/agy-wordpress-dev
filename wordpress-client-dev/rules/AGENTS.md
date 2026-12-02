# WordPress Client Development Routing Rules

Whenever the user asks to build, customize, refactor, or plan a WordPress feature (including custom plugins, site-specific functionality plugins, child themes, Classic/Block/FSE themes, Gutenberg blocks, ACF/custom fields, REST API endpoints, or WooCommerce customizations) — or whenever the active workspace contains WordPress markers (`wp-content/`, `wp-config.php`, `functions.php`, `style.css` with `Theme Name:`, `theme.json`, or a PHP file with `Plugin Name:`):

1. **Always load the `wordpress-dev` skill first** before writing any feature code or architecture specs.
2. **Never skip Phase 1 (Grill-Me Feature Discovery)**: Unless the user explicitly says to skip questions or has already answered all scope/integration/UX/edge-case questions, conduct a focused interactive interview (`ask_question`) to lock down requirements before designing or coding.
3. **Upgrade-Safe Client Customizations Only**: Never edit WordPress core (`wp-admin/`, `wp-includes/`), third-party plugins, or parent themes directly. Isolate client work in a dedicated custom plugin, MU-plugin, or child/custom theme.
4. **Follow the Role Pipeline**: Orchestrate `wp-architect` (spec + user approval gate) -> `wp-coder` (implementation) -> `wp-tester` (static, security, and automated test verification with auto-fix loop).
