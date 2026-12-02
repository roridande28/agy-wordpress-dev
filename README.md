# agy-wordpress-dev

**WordPress Client Development Plugin & Skill for [Google Antigravity](https://antigravity.google)** — built for agencies and freelance WordPress developers.

Every WordPress feature request automatically follows a strict **4-phase engineering pipeline** so client customizations stay upgrade-safe, secure, and tested:

1. **Grill-Me Discovery Interview**: Scans the client repo first, then interviews you on plugin vs. child-theme placement, roles/capabilities, admin UX, caching, WooCommerce Block Checkout / HPOS gotchas, and uninstall data retention before writing code.
2. **`wp-architect` (Architecture Blueprint + Approval Gate)**: Read-only Solutions Architect inspects active themes, plugins, and hooks, producing a complete technical spec and pausing for your approval.
3. **`wp-coder` (WPCS Implementation)**: Implements the approved spec with `ABSPATH` guards, graceful dependency checks, `wp_unslash()` + input sanitization, late output escaping, nonces + `current_user_can()`, `$wpdb->prepare()`, conditional `wp_enqueue_scripts`, and WooCommerce HPOS CRUD APIs.
4. **`wp-tester` (3-Layer QA, Security Audit & Auto-Fix Loop)**: Runs `php -l`, `phpcs`, a line-by-line WordPress security & lifecycle audit, and automated tests (`PHPUnit` / `WP_UnitTestCase` / `Jest` / `WP-CLI`), looping automatically with `wp-coder` until every check passes.

---

## Quick Install (`npx` / `npm`)

### Install directly from GitHub (works immediately)

```bash
# Install globally for all projects in Google Antigravity
npx github:roridande28/agy-wordpress-dev

# Or install into the current WordPress project workspace (.agents/plugins/)
npx github:roridande28/agy-wordpress-dev --workspace
```

### Install from npm (if published to npm registry)

```bash
npx agy-wordpress-dev
# or project-scoped:
npx agy-wordpress-dev --workspace
```

### Uninstall

```bash
npx github:roridande28/agy-wordpress-dev --uninstall
# or remove from current workspace:
npx github:roridande28/agy-wordpress-dev --workspace --uninstall
```

---

## What Gets Installed

```text
wordpress-client-dev/
├── plugin.json                              # Antigravity plugin manifest
├── assets/logo.svg                          # Plugin icon
├── rules/AGENTS.md                          # Auto-activates workflow on WordPress tasks
├── agents/
│   ├── wp-architect.md                      # Read-only WordPress Solutions Architect
│   ├── wp-coder.md                          # Senior WordPress & WooCommerce Developer
│   └── wp-tester.md                         # WordPress QA Engineer & Security Auditor
└── skills/
    └── wordpress-dev/
        ├── SKILL.md                         # 4-Phase Coordinator Runbook
        └── references/
            ├── grill-me-checklist.md        # Client discovery question bank
            ├── architecture-blueprint.md    # Blueprint spec contract
            └── security-and-testing.md      # WPCS, security & HPOS verification protocol
```

---

## License

MIT © [roridande28](https://github.com/roridande28)
