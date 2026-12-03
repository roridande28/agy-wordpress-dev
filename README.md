# agy-wordpress-dev (Token-Lean Edition)

**Token-Efficient WordPress Client Development Plugin & Skill for [Google Antigravity](https://antigravity.google)**.

Engineered to **save 70–80% of tokens** compared to heavy multi-agent workflows by combining **Persistent Project Context (`.agents/wp-context.md`)** with **Adaptive Execution (Lite Mode vs. Full Mode)**:

1. **`.agents/wp-context.md` (Zero Re-Scanning)**: Caches your client's stack (active theme, Gutenberg/Elementor/Bricks/ACF setup, brand colors/fonts, active plugins, and target customization paths) in a compact ~40-line file so the agent never wastes tokens re-scanning `wp-content/` in future chats.
2. **Focused Grill-Me Interview (2–4 Questions)**: Locks down scope, UX, and edge cases via interactive questions before writing code.
3. **Lite Mode (0 Subagents — Fast & Low Token)**: Used automatically for **Landing Pages**, UI sections, CSS styling, page templates, and minor tweaks — executed directly in a single conversation with zero subagent overhead.
4. **Full Pipeline (`wp-architect` -> `wp-coder` -> `wp-tester`)**: Activated **only** for complex, high-risk features (custom plugins, WooCommerce HPOS checkout/order flows, custom `dbDelta` tables, authenticated REST APIs, or 3rd-party integrations).

---

## Quick Install (`npx` / `npm`)

```bash
# Install globally in Google Antigravity (~/.gemini/config/plugins/wordpress-client-dev)
npx github:roridande28/agy-wordpress-dev

# Or install into the current WordPress project workspace (./.agents/plugins/)
npx github:roridande28/agy-wordpress-dev --workspace

# Uninstall
npx github:roridande28/agy-wordpress-dev --uninstall
```

---

## Bundle Structure

```text
wordpress-client-dev/
├── plugin.json                              # Plugin manifest (v1.1.1)
├── rules/AGENTS.md                          # Lightweight 5-line WordPress router
├── agents/
│   ├── wp-architect.md                      # Lean Solutions Architect (Full Mode)
│   ├── wp-coder.md                          # Lean WP & WooCommerce Developer (Full Mode)
│   └── wp-tester.md                         # Lean QA & Security Auditor (Full Mode)
└── skills/
    └── wordpress-dev/
        ├── SKILL.md                         # Smart Router: wp-context + Grill-Me + Lite/Full Mode
        └── references/
            ├── wp-context-template.md       # .agents/wp-context.md template (~40 lines)
            ├── grill-me-checklist.md        # Core plugin & WooCommerce discovery prompts
            ├── architecture-blueprint.md    # Compact blueprint spec contract
            └── security-and-testing.md      # WPCS, security & HPOS verification rules
```

---

## License

MIT © [roridande28](https://github.com/roridande28)
