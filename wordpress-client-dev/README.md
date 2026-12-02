# WordPress Client Development Plugin (`wordpress-client-dev`)

An Antigravity plugin engineered for **agency and freelance WordPress client customizations**—covering custom plugins, child/block/classic themes, Gutenberg blocks, ACF/meta integrations, REST APIs, and WooCommerce extensions.

## Workflow Pipeline

Every feature request automatically follows a structured 4-phase workflow:

1. **Phase 1 — Grill-Me Discovery Interview (Coordinator)**
   - Actively interviews you using structured multiple-choice & clarifying questions to uncover hidden client edge cases, placement (plugin vs. child theme), user roles/permissions, admin UX, WooCommerce/ACF/builder integrations, and migration/uninstall behavior before writing code.
2. **Phase 2 — Architecture Blueprint & Plan Gate (`wp-architect` subagent)**
   - Inspects the active WordPress codebase (themes, plugins, hooks, PHP/WP versions, database conventions) and produces an upgrade-safe **Architecture Blueprint**.
   - Pauses for your approval before implementation starts.
3. **Phase 3 — WPCS Implementation (`wp-coder` subagent)**
   - Implements the approved blueprint cleanly using modern PHP & WordPress APIs, strict sanitization/escaping, nonces, capability checks, `$wpdb->prepare()`, proper asset enqueueing, internationalization (`i18n`), and WooCommerce HPOS compatibility.
4. **Phase 4 — Verification & Auto-Fix Loop (`wp-tester` subagent)**
   - Runs PHP syntax checks (`php -l`), WordPress Coding Standards (`phpcs` if available), a line-by-line WordPress Security & Upgrade-Safety Audit, and automated tests (`PHPUnit` / `WP_UnitTestCase`, `Jest`, or `WP-CLI` checks).
   - If any defect or security gap is found, the coordinator loops `wp-coder` and `wp-tester` automatically until all checks pass.

## Directory Structure

```text
wordpress-client-dev/
├── plugin.json
├── README.md
├── assets/
│   └── logo.svg
├── rules/
│   └── AGENTS.md
├── agents/
│   ├── wp-architect.md
│   ├── wp-coder.md
│   └── wp-tester.md
└── skills/
    └── wordpress-dev/
        ├── SKILL.md
        └── references/
            ├── grill-me-checklist.md
            ├── architecture-blueprint.md
            └── security-and-testing.md
```
