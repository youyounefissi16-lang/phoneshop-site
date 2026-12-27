# زيان فون Zayen Phone

Algerian phone-accessory shop: an Arabic-only, RTL storefront (accessories first, smartphones as a
secondary section) with an Express + SQLite backend and an Arabic RTL admin panel.

## Features

- Arabic-only RTL storefront (`<html lang="ar" dir="rtl">`), mobile-first, violet theme, no brand filters
- Accessory-first catalog: type tiles/chips (chargers, power banks, earbuds, cases, cables), price/type
  filters for accessories, RAM/storage/5G/battery filters for phones, sorting, search, wishlist, compare
- Product pages with colour/storage pickers, specs, reviews, WhatsApp contact and live stock count
- Cart + single-step checkout (no online payment UI): the order is saved, then the team confirms delivery
  details and payment arrangement with the customer by phone/WhatsApp
- Stock control: add-to-cart / quantity steppers are capped by available stock; `POST /api/orders` rejects
  hidden, out-of-stock, over-stock or duplicate-over-stock lines and decrements stock atomically; deleting an
  order puts its quantities back into stock
- Delivery fees for the 58 wilayas (home / desk), free-delivery threshold and promo code from settings
- Admin panel (`/admin`): dashboard, orders (statuses, delete, CSV export of the filtered list), products
  (create/edit/duplicate/hide/delete, up to 4 auto-resized JPEG uploads), settings
- Deep links: `/?p=chg25`, `/?view=catalog`, `/?view=wishlist`

## Tech stack

- Node.js 24+ (uses the built-in `node:sqlite`), Express 4
- Vanilla JS frontend, Tailwind CSS (compiled, not the CDN)
- SQLite database (`shop.db`, created and seeded automatically on first run) + uploaded images on disk

## Project structure

```
server.js               Express app: public + admin APIs, static frontend
db.js                   SQLite schema, seed data, stock-aware order queries
public/index.html       Shop shell (header, footer, overlays)
public/admin.html       Admin panel shell
public/404.html         Not-found page
public/js/catalog.js    Shared catalog data (UMD: browser + Node)
public/js/app.js        Shop logic
public/js/admin.js      Admin panel logic
scripts/                Maintenance scripts (admin password reset)
public/css/site.css     Compiled Tailwind output (generated)
public/img/             Logo (logo.png source + logo-sm.png), favicons, og-image.jpg
src/input.css           Tailwind entry + custom styles
tailwind.config.js      Tailwind theme (brand colors, fonts)
```

## Quick start

```bash
npm install
npm start          # http://localhost:3000
```

Admin panel: <http://localhost:3000/admin> — default password `zayen2025`
(change it with `ADMIN_PASSWORD` in `.env`).

After editing HTML/JS class names, rebuild the stylesheet:

```bash
npm run build:css
```

## Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Default | Purpose |
|---|---|---|
| `ADMIN_PASSWORD` | `zayen2025` | Admin login password — read only when the database is first created (hashed with scrypt) |
| `PORT` | `3000` | HTTP port |
| `DB_PATH` | `./shop.db` (or `DATA_DIR/shop.db`) | SQLite database file |
| `DATA_DIR` | unset | Folder for runtime data (DB + uploads); `~/` expands to the user's home directory. When set, defaults become `DATA_DIR/shop.db` and `DATA_DIR/uploads` |
| `UPLOADS_DIR` | `public/uploads` (or `DATA_DIR/uploads`) | Folder for uploaded product images |
| `TRUST_PROXY` | unset | Set to `1` behind a reverse proxy (Hostinger, Caddy, Nginx) so client IPs and HTTPS are detected |
| `COOKIE_SECURE` | unset | Set to `1` to force the `Secure` flag on the admin session cookie (automatic when HTTPS is detected) |

Notes:
- The admin password and default settings are written the first time the database is created, so set
  `ADMIN_PASSWORD` **before the first boot** on a new server.
- Sublime/Node's native env file loader (`node --env-file-if-exists=.env`) is used by `npm start`; on a
  host just set the variables in the dashboard instead of shipping `.env`.
- `GET /api/health` returns `{ok:true}` for uptime checks.
- Admin → Settings has a **download database backup** button (`GET /api/admin/backup`, admin-only). It
  produces a consistent SQLite snapshot of products, orders, stock and settings (images live in the
  uploads folder and are not inside the DB).

## Scripts

| Command | Description |
|---|---|
| `npm start` | Run the server |
| `npm run dev` | Run with auto-restart on file changes |
| `npm run build:css` | Compile Tailwind to `public/css/site.css` |
| `npm run watch:css` | Rebuild CSS on change |

## Data

Everything runtime-related lives in `shop.db` (schema, products, settings, orders, stock, admin password
hash, sessions) plus the `uploads/` folder for product photos (default `public/uploads/`, ignored by git).

Delete `shop.db` (and `shop.db-shm` / `shop.db-wal`) to reset products, settings, orders, stock and the
admin password back to defaults; the catalog is re-seeded from `public/js/catalog.js` with stock 10 per
product. On a host with shell access, reset only the admin password with
`node scripts/reset-admin-password.js <new-password>` (on Hostinger Free there is no SSH — reset by
deleting the DB via File Manager and redeploying with a new `ADMIN_PASSWORD`).

## Deployment

The app is one Node process serving both the site and the API, so it runs anywhere Node 24 runs. It needs
a **persistent filesystem** for the SQLite DB and uploads.

### Hostinger — Free plan (current deployment)

Free plan: 1 Node.js website, Node 24, 512 MB RAM, 1 GB storage, GitHub deploy, a free temporary HTTPS
subdomain, no credit card. Websites sleep after 7 days without visitors and wake on the next request.
No SSH/cron on free.

**Important:** Hostinger rebuilds the app folder on every deploy (`~/domains/{domain}/hbuilds/current/...`
is replaced), so the database and uploads MUST live outside it — use `DATA_DIR`.

1. Create the site in hPanel: **Websites → Add website → Node.js Apps → Import Git repository** and pick
   this repo.
2. Deployment settings:
   - **Node.js version:** 24
   - **Framework preset:** Express / Other
   - **Build command:** `npm run build:css` (or leave empty — the compiled CSS is committed)
   - **Entry file:** `server.js`
   - **Start command:** `npm start`
3. Environment variables (hPanel → Deployments → Environment variables):

   | Name | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `DATA_DIR` | `~/zayen-data` |
   | `ADMIN_PASSWORD` | a strong password (used when the fresh DB is first created) |
   | `TRUST_PROXY` | `1` |
   | `COOKIE_SECURE` | `1` (optional — forces `Secure` on the admin cookie if HTTPS isn't auto-detected) |

   The app creates `~/zayen-data/` (and `uploads/` inside it) automatically on first boot.
4. Deploy, open the assigned URL, log in at `/admin` with `ADMIN_PASSWORD`.
5. **Persistence check after the first deploy:** add a product or place a test order, then push any commit
   (or press Redeploy) and confirm the order/product/stock is still there. If not, `DATA_DIR` is not
   writable and needs adjusting (it must be an absolute path or `~/...` in the account home).
6. **Backups:** Admin → Settings → download DB backup after changes; save product photos from
   hPanel → File Manager (`zayen-data/uploads`) occasionally. There is no cron on the free plan, so
   backups are manual.

Notes:
- Free plan term is 12 months and the free domain is temporary (custom domains require a paid plan);
  data in `~/zayen-data` is portable to another host at any time.
- Free plan has no SSH; hPanel's File Manager can browse/download `zayen-data` and view logs.

### Other hosts

- **Fly.io / VPS / Railway / any Docker or Node host:** mount a persistent volume at `/data`, set
  `DB_PATH=/data/shop.db`, `UPLOADS_DIR=/data/uploads` (or `DATA_DIR=/data`), `TRUST_PROXY=1` (behind a
  proxy), `NODE_ENV=production` and `ADMIN_PASSWORD`, then run `npm start`. Node 24 is required.
- Render's free web service has an ephemeral filesystem (no persistent disks on free) — not suitable
  without external storage.

## Before going live (placeholders)

- **Instagram link**: the footer Instagram button in `public/index.html` is a placeholder (`href="#"` with a
  `TODO` comment). Replace it with the shop's real profile URL.
- **Domain**: `public/robots.txt`, `public/sitemap.xml` and the `og:image` / `twitter:image` / JSON-LD URLs
  use relative paths or `https://your-domain.dz`. Replace them with the live URL (currently the Hostinger
  subdomain) once known.
- **Admin password**: set a strong `ADMIN_PASSWORD` in the host's environment before the first boot.
- **WhatsApp number**: change it from the admin settings page (it updates the footer and floating button).
