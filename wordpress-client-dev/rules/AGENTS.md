# WordPress Routing (Token-Lean)

When building or customizing a WordPress site/feature or working inside a WordPress workspace (`wp-content/`, `functions.php`, `theme.json`, plugin PHP files):
1. Load the `wordpress-dev` skill first.
2. Read `.agents/wp-context.md` if present instead of re-scanning all of `wp-content/`.
3. Always start with a brief **Grill-Me** discovery (`ask_question`) before coding, then route to **Lite Mode** (0 subagents, for landing pages/UI/minor tweaks) or **Full Mode** (`wp-architect` -> `wp-coder` -> `wp-tester`, reserved for complex backend/WooCommerce features).
4. Never edit WordPress core, parent themes, or third-party plugins directly.
