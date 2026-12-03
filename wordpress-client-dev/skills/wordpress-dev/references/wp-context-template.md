# Template `.agents/wp-context.md` (Simpan di Root Project Klien)

Jika file `.agents/wp-context.md` belum ada di project WordPress klien, buat file ini sekali saja (maksimal 45 baris) setelah cek cepat folder `wp-content/`. Di chat berikutnya, **cukup baca file ini** agar hemat token tanpa scan ulang repo.

```markdown
# WP Project Context

## Stack & Environment
- **WP Type**: [Block Theme (FSE) | Classic Theme | Hybrid | Headless]
- **Active Theme / Child Theme**: `wp-content/themes/<slug>` (Parent: `<slug/none>`)
- **Page Builder / Editor**: [Gutenberg Native | Elementor | Bricks | Divi | ACF Blocks]
- **Key Plugins**: [WooCommerce (HPOS: Yes/No, Checkout: Block/Classic), ACF Pro, dll.]
- **Local URL / CLI**: [mis. http://client.local | wp-env | WP-CLI tersedia/tidak]

## Target Customizations (Tempat Menulis Kode)
- **UI / Landing Page / Styling**: `wp-content/themes/<child-theme>/...`
- **Business Logic / CPT / Hooks**: `wp-content/plugins/<client-core>/...`
- **Prefix & Text Domain**: `<prefix>_` | `<text-domain>` | Namespace: `<Client>\<Feature>`

## Design & Brand Tokens (Untuk Landing Page / UI)
- **Colors**: Primary `#...`, Secondary `#...`, Bg `#...`, Text `#...` (atau ambil dari `theme.json` / CSS vars)
- **Typography**: Heading `<Font>`, Body `<Font>`
- **Container / Breakpoints**: Max-width `<px>`, Mobile `<px>`

## Catatan Klien & Pantangan
- [Contoh: Jangan muat library CSS berat; semua halaman di-cache Cloudflare; simpan data saat uninstall]
```
