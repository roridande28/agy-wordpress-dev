# `.agents/wp-context.md` Template (Save in Client Project Root)

If `.agents/wp-context.md` does not yet exist in the client's WordPress project, generate it once (max 45 lines) after a quick scan of `wp-content/`. In all subsequent chats, **read this file instead of re-scanning the repository** to save tokens.

```markdown
# WP Project Context

## Stack & Environment
- **WP Type**: [Block Theme (FSE) | Classic Theme | Hybrid | Headless]
- **Active Theme / Child Theme**: `wp-content/themes/<slug>` (Parent: `<slug/none>`)
- **Page Builder / Editor**: [Gutenberg Native | Elementor | Bricks | Divi | ACF Blocks]
- **Key Plugins**: [WooCommerce (HPOS: Yes/No, Checkout: Block/Classic), ACF Pro, etc.]
- **Local URL / CLI**: [e.g., http://client.local | wp-env | WP-CLI available/unavailable]

## Customization Targets (Where to Write Code)
- **UI / Landing Pages / Styling**: `wp-content/themes/<child-theme>/...`
- **Business Logic / CPTs / Hooks**: `wp-content/plugins/<client-core>/...`
- **Prefix & Text Domain**: `<prefix>_` | `<text-domain>` | Namespace: `<Client>\<Feature>`

## Brand & Design Tokens (For Landing Pages / UI)
- **Colors**: Primary `#...`, Secondary `#...`, Bg `#...`, Text `#...` (or sourced from `theme.json` / CSS vars)
- **Typography**: Heading `<Font>`, Body `<Font>`
- **Layout / Breakpoints**: Max-width `<px>`, Mobile `<px>`

## Client Constraints & Notes
- [e.g., Avoid heavy CSS frameworks; full-page Cloudflare cache enabled; preserve DB data on uninstall]
```
