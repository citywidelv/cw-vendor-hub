// ============================================================
// City Wide Vendor Shop - Site Configuration
// Edit these values, save, and re-upload (or git push) to update the live site.
// ============================================================
window.CW_CONFIG = {
  // Shop title shown in the header and browser tab
  SITE_NAME: "City Wide Vendor Shop",

  // MASTER CATALOG: a Google Sheet published as CSV.
  // Edit products, prices, stocked status, and stock_qty in the Sheet and the
  // live site picks it up automatically (Google refreshes the published copy
  // every few minutes). Leave blank ("") to use the catalog.csv in this repo.
  // If the Sheet is ever unreachable, the site automatically falls back to
  // the repo's catalog.csv.
  // 2026-11-21: this points at the "Shop Public" tab only. That tab mirrors the catalog tab
  // (Sheet1) without the cost and margin_pct columns, and it is the only tab published to the
  // web. Keep editing products on Sheet1; never publish Sheet1 or Orders.
  CATALOG_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQKNqUqE4xDUT24EmeEthfuPYSvAO7nl5Fb1LbaE3-nU3V5t_EhJYtdk4AETcFiMIcQj2zDrkXgOWEl/pub?gid=36655771&single=true&output=csv",

  // Where orders go. One POST to the CW Team Portal Backend (kind shop_order): it writes
  // the row to the Orders tab of the CW Vendor Shop Catalog sheet (what the Ops Hub
  // Alerts card reads), then emails the market service inbox and the vendor. The order
  // only reads as submitted once the row has landed. Formspree was retired Oct 2 2026:
  // it emailed first and logged to the sheet second, and the sheet write was being lost.
  ORDERS_WEBHOOK: "https://script.google.com/macros/s/AKfycbzfNnrpidCbWB1DeUNgXvRhDFMQgApfpn-3C9GU45wMEHcJpWFl8ZQVo6PUBSRfEVfRdg/exec",

  // Coupon codes (Vendor of the Month, $150 off one order). Checked and redeemed on the
  // CW Solicitations Apps Script (kinds rec_coupon_check / rec_coupon_redeem), never in
  // page code, so no code is ever visible in the source. Leave blank ("") to hide the field.
  COUPON_WEBHOOK: "https://script.google.com/macros/s/AKfycbzfNnrpidCbWB1DeUNgXvRhDFMQgApfpn-3C9GU45wMEHcJpWFl8ZQVo6PUBSRfEVfRdg/exec",

  // Fallback / notification address for orders (used if the endpoint is unreachable)
  ORDER_EMAIL: "LVservicecall@gocitywide.com",
  // CC on fallback order emails
  ORDER_EMAIL_CC: "rnservicecall@gocitywide.com",

  // SPOTLIGHT: one product line called out at the top of the shop home view.
  // Off since Dec 21 2026: the home view now leads with FEATURE (below). To bring the old
  // band back, set category to a catalog category, for example "Desert Dust Sheets".
  SPOTLIGHT: { category: "" },

  // SALE: a timed sale. Between start and end, every product whose regular price is over
  // min_price shows the regular price crossed out and the sale price beside it, and the
  // cart and the order use the sale price. Outside those dates the shop shows regular
  // prices again with no edit needed. Times are Pacific. To run another sale, change the
  // dates and the headline. To stop one early, set end to a past date.
  //   factor: sale price = regular price x factor.
  //   exclude_categories: left out of the general sale (kits already carry their own discount).
  //   rules: a category with its own factor. A rule covers every item in that category at any
  //   price, and wins over factor and exclude_categories. First matching rule wins.
  //   detail: the words in the sale bar that say what is on sale.
  SALE: {
    start: "2026-12-21T00:00:00-08:00",
    end:   "2026-12-31T23:59:59-08:00",
    headline: "End of Year Sale",
    detail: "All EnvirOx, all uniforms and coats, and everything else over $100.",
    min_price: 100,
    factor: 0.866667,
    exclude_categories: ["Starter Chemical Orders"],
    rules: [
      { category: "EnvirOx",  factor: 0.8125 },
      { category: "Uniforms", factor: 0.955882 },
    ],
    end_label: "December 31",
  },

  // EXTRA_PRODUCTS: products sold in the shop that are not on the catalog Sheet yet. Same
  // fields as a Sheet row. A Sheet row with the same id wins, so once a product is added
  // to the Sheet its entry here can be deleted. price is the regular price.
  EXTRA_PRODUCTS: [
    { id: "F001", name: "Mytee S-300H Tempo Heated Carpet Spotter", sku: "MYT-S300H",
      categories: "Carpet Spotters; Equipment", fulfillment: "Supplier Order", source: "Staples",
      price: 1487.69, supplier_sku: "24745460",
      image: "https://www.staples-3p.com/s7/is/image/Staples/sp317289072_sc7",
      description: "Heated portable carpet spotter. 600 watt in-line heater, 85 inches of water lift, about a 1 gallon tank, 25 ft cord, 8 ft hose and a 4 inch upholstery tool. 26 lbs. Made in the USA." },
    { id: "F002", name: "Bissell Little Green Pro Commercial Spot Cleaner", sku: "BIS-BGSS1481",
      categories: "Carpet Spotters; Equipment", fulfillment: "Supplier Order", source: "Staples",
      price: 392.29, supplier_sku: "24598617",
      image: "https://www.staples-3p.com/s7/is/image/Staples/5C240EF9-37B9-4F21-AAE4B8B5E2354C1E_sc7",
      description: "Commercial carry-along carpet spot cleaner. 3/4 gallon tank, 5.7 amp motor, 20 ft cord and a 6 inch stair tool. 1 year commercial warranty." },
  ],

  // FEATURE: the featured equipment on the shop home view. Each group shows its items side
  // by side with no prices; a click opens the item's own page (item.html?id=...) with the
  // price. Text only: prices always come from the catalog and the SALE block.
  //   items[].id      catalog id (Sheet row or EXTRA_PRODUCTS)
  //   items[].tag     one or two words under the photo
  //   items[].best    who it fits, one line
  //   items[].points  short side-by-side facts, same order for every item in the group
  //   items[].why     the reasons to own it, shown on the item's page
  //   payback         true = the item's page shows the "jobs to pay it off" table
  FEATURE: {
    ask_label: "Ask us about an order",
    groups: [
      { key: "spotters", title: "Carpet spotters",
        sub: "Salt rings in Reno. Rain mud in Las Vegas. Holiday spills in every lobby. Take the stain out the same night.",
        labels: ["Best for", "Water", "Tank", "Weight", "Cord"],
        items: [
          { id: "F002", short: "Bissell Little Green Pro", tag: "The starter",
            best: "A few smaller buildings",
            points: ["A few smaller buildings", "Cold rinse", "3/4 gallon", "Light, one hand carry", "20 ft"],
            why: [
              ["Winter is stain season", "Ice melt in Northern Nevada and rain in Las Vegas both end up in the entry carpet. January is when clients notice."],
              ["Fix it the same night", "A spot you lift tonight never becomes a complaint tomorrow. No waiting for the next full carpet clean."],
              ["It rides in your car", "Small enough to carry in one hand and keep in the trunk, so it is there when a building needs it."],
              ["Stairs and chairs too", "The 6 inch tool reaches stair treads, lobby chairs and office seating."],
            ] },
          { id: "F001", short: "Mytee S-300H Tempo", tag: "The pro",
            best: "Bigger routes and tough stains",
            points: ["Bigger routes and tough stains", "Heated rinse, 600 W", "About 1 gallon", "26 lbs", "25 ft"],
            why: [
              ["Heat does the hard part", "Hot rinse loosens salt rings, coffee and tracked-in mud that cold water leaves behind."],
              ["Pulls the water back out", "85 inches of water lift means the carpet dries fast and the spot does not wick back."],
              ["Winter is stain season", "Ice melt in Northern Nevada and rain in Las Vegas both end up in the entry carpet. January is when clients notice."],
              ["Built for daily work", "Made in the USA with a 25 ft cord and an 8 ft hose, sized for a vendor who cleans several buildings."],
            ] },
        ] },
      { key: "scrubbers", title: "Orbital floor machines",
        sub: "One machine opens new kinds of paid work: floor scrubs, restroom scrubs, and tile and grout scrubs. The Pivot also cleans carpet with its carpet pad.",
        labels: ["Best for", "Head", "Floor scrubs", "Restroom scrubs", "Tile and grout", "Carpet"],
        items: [
          { id: "P100", short: "Doodle Scrub Deluxe Kit", tag: "Tight spaces", payback: true,
            services: ["Floor scrubs", "Restroom scrubs", "Tile and grout scrubs"],
            best: "Restrooms, edges and stairs",
            points: ["Restrooms, edges and stairs", "4 x 10 in", "Small rooms and edges", "Yes. Behind toilets, under urinals", "Yes, with the grout pad", "No. There is no carpet pad for it"],
            why: [
              ["Reaches where a mop quits", "Behind toilets, under urinals, along baseboards and on stair treads."],
              ["Restroom scrubs you can bill", "Turns a restroom deep scrub into a short job one person can do."],
              ["Grout that looks new", "The tile and grout pad works the grout lines, not just the tile face."],
              ["Light enough to carry", "About 22 lbs, so it moves between buildings in a car."],
            ] },
          { id: "P065", short: "Square Scrub 20 in Pivot", tag: "Open floors", payback: true,
            services: ["Floor scrubs", "Restroom scrubs", "Tile and grout scrubs", "Low-moisture carpet cleaning (bonnet style), with the carpet pad"],
            best: "Lobbies, halls and open floors",
            points: ["Lobbies, halls and open floors", "14 x 20 in", "Yes. Large areas fast", "Open restroom floors", "Yes, with the grout pad", "Yes, low-moisture cleaning with the Pivot microfiber carpet pad, sold separately"],
            why: [
              ["Scrubs square into corners", "The rectangular head cleans to the wall, so there is less edge work by hand."],
              ["Follows uneven floors", "The pivoting head stays flat on tile and worn floors."],
              ["Four services, one machine", "Change the pad to move from floor scrubs to tile and grout to low-moisture carpet cleaning. The carpet pad is sold separately. Ask us for it."],
              ["Less chemical, less mess", "Orbital scrubbing does more of the work with the pad, so there is less slurry to pick up."],
            ] },
        ],
        // Example pay per job for the pay-it-off table on the item page. Examples only.
        payback_examples: [150, 300, 500] },
    ],
  },

  // FINANCE: monthly payments on a large order paid by pay deduction.
  //   live: false = only the preview link shop/?finance=preview shows it.
  //   tiers: order total over min can be split over up to that many months.
  //   monthly_pct: finance charge, percent per month on the unpaid balance.
  //   version: printed on the order with the agreement the vendor accepted.
  FINANCE: {
    live: true,
    monthly_pct: 1.5,
    tiers: [ { min: 700, months: 3 }, { min: 1000, months: 6 } ],
    due_days: 30,
    version: "2026-12-21d",
  },

  // STARTER_ORDERS: the Starter Chemical Order buttons at the top of Warehouse Quick Order
  // (Robert, Dec 10 2026). One button per chemical program, in this order. Each id is a kit
  // row on the catalog Sheet (category "Starter Chemical Orders"); the items, Brady/EnvirOx
  // item nos. and prices live in that row's kit_items and price, copied from the Exhibit A.
  // A missing or inactive row just drops its button. Set to [] to hide the box.
  // STARTER_LIVE false = only the preview link shop/?starter=preview shows them.
  STARTER_LIVE: false,
  STARTER_ORDERS: [
    { label: "EnvirOx", id: "P206" },
    { label: "Betco", id: "P207" },
    { label: "Betco without dispenser", id: "P208" },
  ],

  // KIT_BAND: optional second home-view band, same shape as SPOTLIGHT (category, kicker,
  // title, sub, note). Off. The apartment community items live under New Building >
  // Apartments 5 Days / Apartments 7 Days, and the kits are built on kit-builder.html.
  KIT_BAND: { category: "" },

  // KIT_UNIFORM: the uniform note shown on every kit card. The client requires the black
  // City Wide polo so residents can tell who is approved on the property.
  KIT_UNIFORM: {
    title: "Required on apartment community sites",
    text: "Black City Wide polo with the Independent Contractor logo, black slacks, and closed non-slip shoes. " +
          "No sweatpants, shorts, jeans or hoodies. Polos are embroidered and ordered through Bennett Uniform; they are not part of the kit price.",
    mens: "https://citywide.bennettuniform.com/men-s-silk-touch-polo",
    womens: "https://citywide.bennettuniform.com/women-s-silk-touch-polo",
  },

  // Default margin percent applied to any catalog row that has a "cost"
  // value but no "price". Rows with an explicit "price" are shown as-is.
  // Example: cost 100.00 with DEFAULT_MARGIN_PCT 25 displays as $125.00.
  DEFAULT_MARGIN_PCT: 25,

  // Sales tax estimate shown at checkout (0 to disable). 8.375 = Clark County NV.
  TAX_RATE_PCT: 0,

  // Text shown in the pricing notice at checkout
  PRICING_NOTICE:
    "This price list is for reference only and does not update automatically when supplier prices change. " +
    "The actual price charged is based on current supplier cost at the time the order is placed and may be " +
    "higher or lower than shown. By submitting an order you authorize City Wide to charge the current price " +
    "and agree that order totals are settled by the payment method you choose below.",
};
