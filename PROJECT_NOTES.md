# Ms. Peet's Treats: Project Notes

**Repo location:** `personal-projects/ms-peets-treats/`
**Status:** Production-ready static site built in the approved Sweet-Shop Pop! style; verified on desktop (`1440x900`) and mobile (`390x844`) with zero console, HTTP, or layout errors.

## Live Unlisted Preview

- **Preview URL:** `https://dev-postin1.github.io/ms-peets-treats-preview/`
- **Search indexing:** Blocked via `<meta name="robots" content="noindex, nofollow, noarchive">` and `robots.txt` (`Disallow: /`).
- **Take down after review:** Run `gh repo delete dev-postin1/ms-peets-treats-preview --yes` (run `gh auth refresh -h github.com -s delete_repo` once first if the token lacks delete scope, or delete the repo in GitHub Settings).

## Real Assets & Menu Inventory

All content is sourced directly from the shared Google Drive folder (`Brand design` and `Recipes :D`), with zero fabricated flavors, fake contact details, or leaked kitchen measurements.

- **Brand artwork (`assets/`):**
  - `logo.png` (trimmed transparent kawaii cupcake mascot + "Ms. Peet's Treats" wordmark)
  - `sticker.png` (trimmed transparent circular "made with love" badge + site favicon)
- **Swag mockups (`assets/`):**
  - `merch-hat-pink.jpg`, `merch-hat-purple.jpg`
  - `merch-shirt-stripe-clean.jpg`, `merch-shirt-lavender-clean.jpg`
- **Menu lineup (`js/site-data.js`, 13 real items):**
  - **Regular Daily Cupcakes (4):** Vanilla Buttercream, Chocolate Buttercream (marked small-batch recipe in progress), Strawberry Buttercream (house-boiled no-added-sugar strawberry jam), Caramel Buttercream.
  - **Seasonal, Fillings & Monthly Drops (4):** Pumpkin Pie Buttercream, Apple Pie & Cinnamon Streusel (Granny Smith and Honeycrisp apples + cinnamon streusel), Strawberry Jam-Filled Cupcake, Monthly Rotating Flavor.
  - **Classic Bakery Cookies (5):** Chocolate Chip, Double Chocolate, Sugar Cookie, Macadamia, Snickerdoodle.
- **Interactive features (`js/app.js`):** Mix-and-match 6-Pack Box Builder (supports quote mode now and automatic dollar/bundle math once prices are entered), category filters, Swag wishlist, and Order Inquiry builder that imports box and swag selections.

## Launch Checklist (Waiting on Ms. Peet)

- [ ] **Pricing:** Individual cupcake/cookie prices, 6-pack bundle price, and merch prices (or confirm if merch stays "Coming Soon").
- [ ] **Hours & location:** Bake/pickup schedule, service area, and pickup vs delivery rules.
- [ ] **Contact & ordering:** Real email, phone, Instagram/social handles, and any order/payment link (Square, Venmo, Zelle, Google Form).
- [ ] **Founder bio:** Personal story for `story.paragraphs`.
- [ ] **Real photos:** Baked-good photos and optional owner photo for `assets/`.
- [ ] **Menu confirmations:** Confirm Chocolate Buttercream is ready for launch, confirm Macadamia vs White Chocolate Macadamia naming, and add the first named Monthly Drop flavor.
- [ ] **Allergens & cottage food notice:** Review and approve `story.allergenNotice` and any state cottage-food disclaimer.
- [ ] **Production indexing:** Remove the `noindex` meta tag and update `robots.txt` when moving to a public production domain.

## Quick Edit & Local Preview

1. Edit `js/site-data.js` to swap prices, flavors, hours, bio, or contact links (no HTML or CSS edits needed).
2. Run `node serve.mjs` from this project folder and open `http://127.0.0.1:4180/`.
