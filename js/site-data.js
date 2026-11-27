/*
 * ============================================================================
 * MS. PEET'S TREATS - EASY SITE DATA & CONTENT FILE
 * ============================================================================
 * Edit this file anytime to update menu items, prices, merch, story copy,
 * business hours, or contact links. No HTML or CSS changes required.
 *
 * QUICK LAUNCH CHECKLIST (fields to fill in when ready):
 * 1. Menu prices: Replace `price: null` with a number (for example `4.5`),
 *    and update `priceLabel` (for example `"$4.50"`).
 * 2. 6-Pack bundle price: Set `boxBuilder.bundlePrice` to a number (for
 *    example `24`) to show automatic 6-pack bundle pricing and savings.
 * 3. Monthly rotating flavor: Update the `monthly-rotating-flavor` item name
 *    and description whenever you announce a new monthly drop.
 * 4. Merch availability & prices: Replace `price: null` and `"Coming Soon"`
 *    on each cap or shirt once merch orders open.
 * 5. Our Story: Add your personal baker bio inside `story.paragraphs`.
 * 6. Hours & Contact: Update `visit.hours` and replace `null` with your real
 *    `location`, `phone`, `email`, `instagram`, `instagramUrl`, and
 *    `orderFormUrl` (Square, Google Form, Venmo, etc.).
 * 7. Photos: Drop real treat photos in `assets/` when ready.
 * ============================================================================
 */

window.MS_PEETS_SITE = {
  brand: {
    name: "Ms. Peet's Treats",
    tagline: "made with love",
    eyebrow: "Small-Batch Cupcakes & Cookies, Made With Love",
    heroHeadlineLead: "Frosting Swirls & ",
    heroHeadlineAccent: "Sweet-Shop",
    heroHeadlineTail: " Smiles!",
    heroCopy:
      "Hand-swirled buttercream cupcakes, real-fruit and scratch fillings, and five classic bakery cookies baked fresh in small batches. Mix your dream 6-pack box and send a quick custom request.",
    heroBadges: [
      "Real Salted Butter",
      "Scratch Fruit Fillings",
      "Mix & Match 6-Packs"
    ],
    mascotTag: "Baked Fresh!",
    logoSrc: "assets/logo.png",
    stickerSrc: "assets/sticker.png",
    footerNote: "Small-batch cupcakes and cookies baked fresh to order."
  },

  boxBuilder: {
    size: 6,
    bundlePrice: null,
    bundleLabel: "Custom 6-Pack Quote",
    subtitle:
      "Tap any cupcake or cookie below, or click a quick flavor chip, to fill your 6-pack candy box and send your picks in one click.",
    quickAddIds: [
      "vanilla-buttercream",
      "strawberry-buttercream",
      "caramel-buttercream",
      "pumpkin-pie-buttercream",
      "chocolate-chip",
      "snickerdoodle"
    ]
  },

  categories: [
    {
      id: "daily-cupcakes",
      name: "Regular Daily Cupcakes",
      ribbon: "Signature hand-piped buttercream flavors whipped in small batches.",
      accent: "pink"
    },
    {
      id: "seasonal-monthly",
      name: "Seasonal, Fillings & Monthly Drops",
      ribbon: "Scratch fruit fillings, cozy seasonal swirls, and rotating monthly specials.",
      accent: "purple"
    },
    {
      id: "cookies",
      name: "Classic Bakery Cookies",
      ribbon: "Five timeless homemade cookie flavors baked golden on the edges and soft inside.",
      accent: "gold"
    }
  ],

  menu: [
    /* --- REGULAR DAILY CUPCAKES --- */
    {
      id: "vanilla-buttercream",
      categoryId: "daily-cupcakes",
      name: "Vanilla Buttercream",
      badge: "Daily Classic",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Tender scratch-baked cupcake topped with tall, fluffy vanilla buttercream whipped with real salted butter and pure Watkins vanilla.",
      highlights: [
        "Real salted butter",
        "Pure Watkins vanilla",
        "Daily menu"
      ],
      iconKey: "cupcake-vanilla",
      boxEligible: true
    },
    {
      id: "chocolate-buttercream",
      categoryId: "daily-cupcakes",
      name: "Chocolate Buttercream",
      badge: "Small-Batch Recipe",
      status: "perfecting",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Velvety chocolate buttercream crafted with 100% Ghirardelli baking cocoa, pure vanilla, and a touch of raw honey. Currently being perfected in our kitchen for final launch.",
      highlights: [
        "100% Ghirardelli cocoa",
        "Touch of raw honey",
        "Recipe in progress"
      ],
      iconKey: "cupcake-chocolate",
      boxEligible: true
    },
    {
      id: "strawberry-buttercream",
      categoryId: "daily-cupcakes",
      name: "Strawberry Buttercream",
      badge: "Real Berry Jam",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Bright pink strawberry buttercream swirled with our house-boiled, no-added-sugar strawberry jam cooked down from real berries.",
      highlights: [
        "House-boiled strawberry jam",
        "No added sugar in jam",
        "Real berries"
      ],
      iconKey: "cupcake-strawberry",
      boxEligible: true
    },
    {
      id: "caramel-buttercream",
      categoryId: "daily-cupcakes",
      name: "Caramel Buttercream",
      badge: "Daily Favorite",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Rich, silky caramel buttercream folded with smooth caramel sauce and real salted butter for a warm, buttery finish.",
      highlights: [
        "Smooth caramel sauce",
        "Real salted butter",
        "Daily menu"
      ],
      iconKey: "cupcake-caramel",
      boxEligible: true
    },

    /* --- SEASONAL, FILLINGS & MONTHLY DROPS --- */
    {
      id: "pumpkin-pie-buttercream",
      categoryId: "seasonal-monthly",
      name: "Pumpkin Pie Buttercream",
      badge: "Seasonal",
      status: "seasonal",
      price: null,
      priceLabel: "Seasonal Quote",
      description:
        "Cozy seasonal cupcake crowned with spiced pumpkin pie buttercream made with real pumpkin puree and warm pumpkin pie spice.",
      highlights: [
        "Real pumpkin puree",
        "Warm pumpkin pie spice",
        "Seasonal batch"
      ],
      iconKey: "cupcake-pumpkin",
      boxEligible: true
    },
    {
      id: "apple-pie-streusel",
      categoryId: "seasonal-monthly",
      name: "Apple Pie & Cinnamon Streusel",
      badge: "Scratch Filling",
      status: "seasonal",
      price: null,
      priceLabel: "Seasonal Quote",
      description:
        "Tucked with scratch-simmered Granny Smith and Honeycrisp apples spiced with cinnamon, nutmeg, and lemon, finished with a buttery cinnamon streusel topping.",
      highlights: [
        "Granny Smith & Honeycrisp",
        "Buttery cinnamon streusel",
        "Scratch filling"
      ],
      iconKey: "cupcake-apple-pie",
      boxEligible: true
    },
    {
      id: "strawberry-jam-filled",
      categoryId: "seasonal-monthly",
      name: "Strawberry Jam-Filled Cupcake",
      badge: "House Filling",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Soft scratch cupcake filled with a bright, fruity strawberry jam center and finished with a generous hand-piped buttercream swirl.",
      highlights: [
        "House strawberry jam center",
        "Real berry flavor",
        "Hand-piped swirl"
      ],
      iconKey: "cupcake-jam-filled",
      boxEligible: true
    },
    {
      id: "monthly-rotating-flavor",
      categoryId: "seasonal-monthly",
      name: "Monthly Rotating Flavor",
      badge: "Monthly Drop",
      status: "monthly",
      price: null,
      priceLabel: "Monthly Quote",
      description:
        "A limited-run specialty cupcake flavor dreamed up fresh each month. Pop this pick into your 6-pack box and ask what is baking this month.",
      highlights: [
        "New flavor each month",
        "Limited small batch",
        "Ask for current drop"
      ],
      iconKey: "cupcake-monthly",
      boxEligible: true
    },

    /* --- COOKIES --- */
    {
      id: "chocolate-chip",
      categoryId: "cookies",
      name: "Chocolate Chip",
      badge: "Classic Cookie",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Timeless bakery-style chocolate chip cookie baked with crisp golden edges, a tender chewy center, and melty chocolate in every bite.",
      highlights: [
        "Golden edges",
        "Soft chewy center",
        "Small batch"
      ],
      iconKey: "cookie-choc-chip",
      boxEligible: true
    },
    {
      id: "double-chocolate",
      categoryId: "cookies",
      name: "Double Chocolate",
      badge: "Rich Cocoa",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Deep, fudgy cocoa cookie dough packed with chocolate chips for rich double-chocolate flavor right out of the oven.",
      highlights: [
        "Rich cocoa dough",
        "Extra chocolate",
        "Bakery style"
      ],
      iconKey: "cookie-double-choc",
      boxEligible: true
    },
    {
      id: "sugar-cookie",
      categoryId: "cookies",
      name: "Sugar Cookie",
      badge: "Sweet Classic",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Soft, pillowy classic sugar cookie with warm buttery vanilla sweetness that pairs effortlessly with any cupcake box.",
      highlights: [
        "Soft & tender",
        "Sweet vanilla note",
        "Crowd favorite"
      ],
      iconKey: "cookie-sugar",
      boxEligible: true
    },
    {
      id: "macadamia",
      categoryId: "cookies",
      name: "Macadamia",
      badge: "Nutty Crunch",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Buttery, chewy bakery cookie studded with rich roasted macadamia nuts for a satisfying crisp, creamy crunch.",
      highlights: [
        "Roasted macadamia nuts",
        "Contains tree nuts",
        "Buttery crunch"
      ],
      iconKey: "cookie-macadamia",
      boxEligible: true
    },
    {
      id: "snickerdoodle",
      categoryId: "cookies",
      name: "Snickerdoodle",
      badge: "Cinnamon Sugar",
      status: "available",
      price: null,
      priceLabel: "Ask for Quote",
      description:
        "Soft, crackle-topped cookie rolled generously in sweet cinnamon sugar for a warm, nostalgic bakery favorite.",
      highlights: [
        "Cinnamon sugar coat",
        "Pillowy soft",
        "Cozy classic"
      ],
      iconKey: "cookie-snickerdoodle",
      boxEligible: true
    }
  ],

  merch: [
    {
      id: "pink-logo-cap",
      name: "Blossom Pink Logo Cap",
      category: "Headwear",
      badge: "Official Swag",
      price: null,
      priceLabel: "Coming Soon",
      image: "assets/merch-hat-pink.jpg",
      isCap: true,
      description:
        "Washed pastel pink dad cap featuring the white-outlined Ms. Peet's Treats wordmark with tiny pink hearts across the front."
    },
    {
      id: "purple-logo-cap",
      name: "Royal Purple Logo Cap",
      category: "Headwear",
      badge: "Official Swag",
      price: null,
      priceLabel: "Coming Soon",
      image: "assets/merch-hat-purple.jpg",
      isCap: true,
      description:
        "Bold royal purple cotton twill cap topped with the signature two-tone Ms. Peet's Treats logo across the crown."
    },
    {
      id: "pink-stripe-button-up",
      name: "Pink Candy-Stripe Button-Up",
      category: "Apparel",
      badge: "Front + Back Art",
      price: null,
      priceLabel: "Coming Soon",
      image: "assets/merch-shirt-stripe-clean.jpg",
      isCap: false,
      description:
        "Pink-and-white vertical striped short-sleeve button-up with the smiling cupcake crest on the chest and the full made-with-love badge on the back."
    },
    {
      id: "lavender-button-up",
      name: "Soft Lavender Button-Up",
      category: "Apparel",
      badge: "Front + Back Art",
      price: null,
      priceLabel: "Coming Soon",
      image: "assets/merch-shirt-lavender-clean.jpg",
      isCap: false,
      description:
        "Pastel lavender short-sleeve button-up showcasing the Ms. Peet's Treats chest emblem and oversized back graphic."
    }
  ],

  story: {
    eyebrow: "Behind the Cupcake",
    headline: "Real Ingredients, Small Batches, Made With Love",
    badges: ["Real Butter", "Scratch Fillings", "Baked Fresh"],
    paragraphs: [
      "At Ms. Peet's Treats, every cupcake swirl and cookie tray starts with honest pantry ingredients and unhurried small-batch care. We whip our buttercream with real salted butter and pure Watkins vanilla, fold in 100% Ghirardelli cocoa with raw honey for our chocolate recipe, and boil down fresh strawberries from scratch with no added sugar for our berry frosting.",
      "When seasonal flavors roll around, we dice Granny Smith and Honeycrisp apples by hand for warm spiced apple pie filling, bake buttery cinnamon streusel from scratch, and dream up rotating monthly drops alongside our five classic bakery cookies. Every box leaves the kitchen frosted by hand and made with love."
    ],
    signoff: "Ms. Peet's Treats: made with love",
    craftNotes: [
      {
        label: "Real Salted Butter & Pure Vanilla",
        detail: "Rich, creamy buttercream built on real salted butter and pure Watkins vanilla extract."
      },
      {
        label: "House-Boiled Strawberry Jam",
        detail: "Blended fresh strawberries cooked down slowly with no added sugar for real berry flavor."
      },
      {
        label: "100% Ghirardelli Cocoa & Raw Honey",
        detail: "Deep baking cocoa paired with a touch of raw honey in our small-batch chocolate buttercream."
      },
      {
        label: "Scratch Apple Pie & Cinnamon Streusel",
        detail: "Diced Granny Smith and Honeycrisp apples simmered with cinnamon and nutmeg under buttery streusel."
      }
    ],
    allergenNotice:
      "Allergen Note: Our treats are made in a small-batch kitchen using dairy (real butter), wheat/gluten (flour), tree nuts (macadamia cookies), and raw honey (chocolate buttercream; not recommended for infants under 1 year). Eggs and soy may also be present. Please mention any food allergies in your order note before ordering."
  },

  visit: {
    hoursTitle: "Small-Batch Bake Schedule",
    hoursStatus: "Launching Soon: Custom Pre-Orders & Inquiries",
    hours: [
      { day: "Custom Boxes", time: "Baked fresh to order by inquiry" },
      { day: "Monthly Drops", time: "Rotating specialty flavor announced monthly" },
      { day: "Pickup & Hours", time: "Final local schedule coming soon" }
    ],
    contactTitle: "Order & Custom Box Inquiries",
    contactIntro:
      "We are putting the final touches on our launch schedule, pricing, and direct contact channels. Build your 6-pack box above, save any Swag favorites, and use the form below to prepare a ready-to-share order note.",
    location: null,
    phone: null,
    email: null,
    instagram: null,
    instagramUrl: null,
    orderFormUrl: null
  }
};
