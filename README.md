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

- Node.js 22.9+ (24 recommended; uses the built-in `node:sqlite`), Express 4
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
| `DATA_DIR` | `./.data` in production, unset locally | Folder for runtime data (DB + uploads); `~/` expands to the user's home directory. Defaults become `DATA_DIR/shop.db` and `DATA_DIR/uploads` |
| `UPLOADS_DIR` | `<DATA_DIR>/uploads` or `public/uploads` | Folder for uploaded product images |
| `TRUST_PROXY` | unset | Set to `1` behind the host's HTTPS proxy (noconfig, Caddy, Nginx) so client IPs and HTTPS are detected |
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
`node scripts/reset-admin-password.js <new-password>`. On noconfig there is no shell — reset by deleting
the DB (Project → `.data` via the Terminal tab, or start a fresh project) and redeploying with a new
`ADMIN_PASSWORD`.

## Deployment

The app is one Node process serving both the site and the API, so it runs anywhere Node 22.9+ runs. It
needs a **persistent filesystem** for the SQLite DB and uploads.

### noconfig — Free plan (current deployment)

Free plan: £0, no card, Node.js 22, 256 MB RAM, 1 GB storage, GitHub import, a free
`your-app.noconfig.online` HTTPS address, 1 free custom domain. Apps sleep after 5 minutes without
visitors and wake on the next request (1–2 s for a small Node app). On Free the **code is public**;
`.env` values and `.data/` stay private. A small noconfig badge appears on the free address.

1. Sign up at <https://noconfig.app/signup> (GitHub login works) and choose **New project → Import from
   GitHub** → authorize the `phoneshop-site` repo.
2. noconfig reads `package.json`: it installs dependencies and runs `npm start` (which is
   `node --env-file-if-exists=.env server.js`). No start command needs to be typed; if the Runtime tab
   shows something else, set the start command to `npm start`.
3. Open `.env` in the project editor and paste (replace the password with a strong one — it is only used
   when the fresh DB is first created):

   ```dotenv
   NODE_ENV=production
   TRUST_PROXY=1
   COOKIE_SECURE=1
   ADMIN_PASSWORD=<your strong password>
   ```

   In production the app stores everything in `./.data/` automatically: `.data/shop.db` (SQLite) and
   `.data/uploads/` (product photos). Both survive restarts, sleep and redeploys. Leave `PORT` unset —
   noconfig injects it.
4. Save. Open the assigned `https://<name>.noconfig.online` address: the storefront loads and the DB is
   seeded with 32 visible products (stock 10 each). Log in at `/admin` with `ADMIN_PASSWORD`.
5. **Persistence check:** place a test order or change a setting, then push any commit to GitHub (or
   restart the app from the project) and confirm the order/setting/stock is still there. If `DATA_DIR`
   was overridden in `.env`, remove it so the default `.data/` is used.
6. **Backups:** Admin → Settings → download DB backup after changes. Product photos are in `.data/uploads`
   inside the project container; the admin backup does not include images.

Notes:
- Free projects are public: anyone can read the code. Secrets live only in `.env` (private), data in
  `.data/` (private). If the GitHub repo is private and the import needs access, either grant the noconfig
  GitHub app access or make the repo public (there are no secrets in it).
- The free custom domain can be connected later (Project → Domains) with automatic HTTPS.

### Other hosts

- **Fly.io / VPS / Railway / any Docker or Node host:** mount a persistent volume at `/data`, set
  `DATA_DIR=/data` (or `DB_PATH=/data/shop.db` + `UPLOADS_DIR=/data/uploads`), `TRUST_PROXY=1` (behind a
  proxy), `NODE_ENV=production` and `ADMIN_PASSWORD`, then run `npm start`. Node 22.9+ is required.
- Render's free web service has an ephemeral filesystem (no persistent disks on free) — not suitable
  without external storage.

## Live site

- URLs: **<https://phoneshop-site.noconfig.online>** · admin at **`/admin`**
- `public/robots.txt`, `public/sitemap.xml`, `public/index.html` (canonical, OG/Twitter, JSON-LD) already use
  this address. If the project is renamed or a custom domain is connected, update those files with the new
  origin (search for `phoneshop-site.noconfig.online`).
- The noconfig project keeps its own copy of the code (it does not auto-pull from GitHub after the initial
  import). Apply changes in the noconfig editor/API (or via its git remote) as well as here.
- Production `.env` on noconfig: `ADMIN_PASSWORD`, `NODE_ENV=production`, `TRUST_PROXY=1`,
  `COOKIE_SECURE=1`. The live database and uploaded photos are in the private `/app/.data/` folder
  (`shop.db`, `uploads/`).
- **Backups:** Admin → Settings → download DB backup after changes (photos not included).
- **Instagram link**: the footer Instagram button in `public/index.html` is a placeholder (`href="#"`).
  Replace it with the shop's real profile URL when available.
- **Shop settings**: change the WhatsApp number, delivery fees, promo code and stock counts from the admin
  settings/products pages (the seed values are placeholders).
