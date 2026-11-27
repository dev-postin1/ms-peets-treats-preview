# Ms. Peet's Treats Website

Production static website for **Ms. Peet's Treats** ("made with love"), living at `personal-projects/ms-peets-treats/`. Built in the approved Sweet-Shop Pop! style with zero build steps or external frameworks.

See [PROJECT_NOTES.md](PROJECT_NOTES.md) for current build status, live unlisted preview info, verified asset/menu inventory, and the owner launch checklist.

## 1. Run Local Preview

From this folder (`personal-projects/ms-peets-treats/`):

```powershell
node serve.mjs
```

Then open `http://127.0.0.1:4180/` in your browser (if port 4180 is busy, the script automatically prints the next available port).

## 2. How to Update Menu, Prices, Contact Info & Photos

Almost all site copy lives in one plain JavaScript file: `js/site-data.js`.

- **Menu prices:** Find any item in `menu` and change `price: null` to a number (for example `4.5`), then update `priceLabel` (for example `"$4.50"`). The 6-Pack Box Builder automatically switches from quote mode to live dollar totals.
- **6-Pack bundle pricing:** Set `boxBuilder.bundlePrice` to a number (for example `24`) to show automatic 6-pack bundle pricing and savings.
- **Monthly rotating flavor:** Edit the `monthly-rotating-flavor` entry in `menu` whenever you announce a new monthly drop.
- **Chocolate Buttercream status:** Change `status: "perfecting"` to `status: "available"` and update `badge` once the recipe is finalized.
- **Swag Shop prices:** Replace `price: null` and `priceLabel: "Coming Soon"` on each item in `merch` when ready to sell hats or shirts.
- **Founder story:** Edit `story.paragraphs` with your personal bio and baking story.
- **Hours & contact info:** Update `visit.hours`, then replace `null` with your real `location`, `phone`, `email`, `instagram`, `instagramUrl`, and `orderFormUrl`. Contact cards and the direct Email Inquiry button appear automatically as soon as those values are filled in.
- **Real photos:** Add real cupcake, cookie, or kitchen photos to `assets/` whenever they are ready.

## 3. Deploy

This is a static site (`index.html`, `css/`, `js/`, `assets/`) with no build step:

- **Vercel:** Run `vercel` inside this folder (or connect a GitHub repo to Vercel with Framework Preset = `Other` and Output Directory = `.`).
- **Cloudflare Pages:** Connect the repo or upload this folder directly with Build Command left blank and Build Output Directory set to `.`.
- **Custom domain:** Point your domain (for example `mspeetstreats.com`) in Vercel or Cloudflare Pages once purchased, and remove `noindex` from `index.html` and `robots.txt` when ready to go public.
