# agy-wordpress-dev (Token-Lean Edition)

**Token-Efficient WordPress Client Development Plugin & Skill for [Google Antigravity](https://antigravity.google)**.

Dirancang agar **hemat 70–80% token** dibanding pipeline multi-agent biasa berkat **Persistent Project Context (`.agents/wp-context.md`)** dan **Adaptive Mode (Lite vs. Full)**:

1. **`.agents/wp-context.md` (Zero Re-Scan)**: Menyimpan stack klien (theme, builder/Gutenberg, warna/font, plugin aktif, path kerja) dalam 1 file tipis (~40 baris) sehingga AI tidak perlu scan ulang `wp-content/` di setiap chat baru.
2. **Grill-Me Singkat (2–4 Pertanyaan)**: Mengunci kebutuhan sebelum coding tanpa membuang token.
3. **Lite Mode (0 Subagent — Cepat & Hemat Token)**: Untuk **Landing Page**, section UI, CSS/styling, page template, atau shortcode ringan — dikerjakan langsung dalam 1 percakapan tanpa spawn subagent.
4. **Full Pipeline (`wp-architect` -> `wp-coder` -> `wp-tester`)**: Hanya diaktifkan untuk fitur kompleks berisiko tinggi (custom plugin besar, checkout/order WooCommerce HPOS, custom DB `dbDelta`, REST API/auth).

---

## Quick Install (`npx` / `npm`)

```bash
# Install global di Google Antigravity (~/.gemini/config/plugins/wordpress-client-dev)
npx github:roridande28/agy-wordpress-dev

# Atau install khusus di workspace project WordPress saat ini (./.agents/plugins/)
npx github:roridande28/agy-wordpress-dev --workspace

# Uninstall
npx github:roridande28/agy-wordpress-dev --uninstall
```

---

## Struktur Bundle

```text
wordpress-client-dev/
├── plugin.json                              # Manifest v1.1.0
├── rules/AGENTS.md                          # Router tipis (5 baris)
├── agents/
│   ├── wp-architect.md                      # Lean Solutions Architect (Full Mode)
│   ├── wp-coder.md                          # Lean WP & WooCommerce Developer (Full Mode)
│   └── wp-tester.md                         # Lean QA & Security Auditor (Full Mode)
└── skills/
    └── wordpress-dev/
        ├── SKILL.md                         # Smart Router: wp-context + Grill-Me + Lite/Full Mode
        └── references/
            ├── wp-context-template.md       # Template .agents/wp-context.md (~40 baris)
            ├── grill-me-checklist.md        # Pertanyaan inti plugin/WooCommerce
            ├── architecture-blueprint.md    # Kontrak blueprint ringkas
            └── security-and-testing.md      # Aturan keamanan WPCS & HPOS
```

---

## License

MIT © [roridande28](https://github.com/roridande28)
