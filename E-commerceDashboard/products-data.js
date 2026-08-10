/* ==========================================================================
   Fount & Co. — shared product catalog
   Used by index.html, product.html, cart.html
   ========================================================================== */

const PRODUCTS = [
  {
    id: 1,
    title: "Fieldnote Dot Grid A5",
    category: "Notebooks",
    material: "Recycled cotton paper",
    price: 28,
    oldPrice: null,
    badge: "Bestseller",
    emoji: "📓",
    thumb: "thumb-1",
    desc: "Cotton paper, lay-flat spine, 160 numbered pages.",
    longDesc: "Made from 100% recycled cotton paper with a satisfying tooth for both fountain pens and pencils. The Smyth-sewn spine lies fully flat at any page, and every sheet is numbered with a running index at the front so this notebook can double as a reference log. Comes with a rear pocket for loose receipts and cards.",
    specs: ["160 numbered pages", "Dot grid, 5mm spacing", "148 × 210mm (A5)", "Lay-flat Smyth-sewn binding"]
  },
  {
    id: 2,
    title: "Ledger Rollerball Pen",
    category: "Pens & ink",
    material: "Anodized aluminum",
    price: 36,
    oldPrice: 45,
    badge: "New",
    emoji: "🖊️",
    thumb: "thumb-2",
    desc: "Milled aluminum body with a smooth 0.5mm tip.",
    longDesc: "CNC-milled from a single aluminum rod and hard-anodized for a scratch-resistant finish that only gets better with age. The 0.5mm rollerball tip lays down a consistent line with none of the skipping you get from cheaper cartridges. Refillable with any standard Parker-style rollerball cartridge.",
    specs: ["0.5mm rollerball tip", "Anodized aluminum body", "Refillable cartridge", "128mm capped length"]
  },
  {
    id: 3,
    title: "Oak Desk Organizer",
    category: "Storage",
    material: "Solid oak",
    price: 64,
    oldPrice: null,
    badge: "Studio pick",
    emoji: "🗂️",
    thumb: "thumb-3",
    desc: "Solid oak tray for pens, cards and small tools.",
    longDesc: "Hand-finished solid oak, sanded to a soft touch and sealed with a food-safe oil. Three compartments keep pens, business cards and small tools sorted without a single drawer to dig through. The felt base protects your desk surface and keeps the tray from sliding.",
    specs: ["Solid oak, oil finish", "3 compartments", "220 × 110 × 40mm", "Felt base pad"]
  },
  {
    id: 4,
    title: "Loose Leaf Refill Pack",
    category: "Paper & refills",
    material: "Recycled cotton paper",
    price: 14,
    oldPrice: null,
    badge: "Refill",
    emoji: "📄",
    thumb: "thumb-4",
    desc: "100 sheets, fits all Fieldnote ring binders.",
    longDesc: "The same 100gsm cotton paper used across the Fieldnote line, pre-punched to fit any of our ring binders. Each pack includes 100 sheets in your choice of dot grid, lined, or blank — sold here as a mixed pack of all three.",
    specs: ["100 sheets per pack", "100gsm cotton paper", "Pre-punched, universal fit", "Dot / lined / blank mix"]
  },
  {
    id: 5,
    title: "Leather Folio Sleeve",
    category: "Storage",
    material: "Vegetable-tanned leather",
    price: 98,
    oldPrice: null,
    badge: "Limited",
    emoji: "💼",
    thumb: "thumb-5",
    desc: "Vegetable-tanned leather, fits 13\" laptops.",
    longDesc: "Full-grain, vegetable-tanned leather that develops a deep patina with use. Sized to fit any 13-inch laptop alongside a notebook and a few pens in the front pocket. No zippers or hardware to scratch your screen — just a magnetic clasp closure.",
    specs: ["Fits 13\" laptops", "Full-grain veg-tanned leather", "Magnetic clasp closure", "Front pocket for notebook + pens"]
  },
  {
    id: 6,
    title: "Brass Ruler & Weight",
    category: "Desk tools",
    material: "Anodized aluminum",
    price: 32,
    oldPrice: null,
    badge: "Desk tool",
    emoji: "📐",
    thumb: "thumb-6",
    desc: "A dual-purpose paperweight and 20cm ruler.",
    longDesc: "Solid brass, machined and hand-polished, then given a light lacquer to slow the natural patina. It's heavy enough to hold down loose paper on a windy desk, and the etched 20cm scale makes it useful for actual measuring too — not just decoration.",
    specs: ["Solid brass, lacquered", "20cm etched scale", "180g weight", "Doubles as a paperweight"]
  },
  {
    id: 7,
    title: "Grid Sticky Notes Set",
    category: "Paper & refills",
    material: "Recycled cotton paper",
    price: 12,
    oldPrice: 16,
    badge: "Bundle",
    emoji: "🗒️",
    thumb: "thumb-1",
    desc: "Three pads of dot-grid sticky notes, 50 sheets each.",
    longDesc: "Three 3x3-inch pads of dot-grid sticky notes, made from the same recycled cotton stock as our notebooks. Strong adhesive strip holds through a full workday without curling at the edges.",
    specs: ["3 pads, 50 sheets each", "76 × 76mm", "Dot grid print", "Recycled cotton paper"]
  },
  {
    id: 8,
    title: "Walnut Pen Tray",
    category: "Desk tools",
    material: "Solid oak",
    price: 42,
    oldPrice: null,
    badge: "New",
    emoji: "🖋️",
    thumb: "thumb-2",
    desc: "A slim tray for 4–6 pens, cut from solid walnut.",
    longDesc: "A slim, single-piece walnut tray with routed grooves sized for our Ledger Rollerball and most standard pens. Sits flush against a notebook or laptop without taking up much desk real estate.",
    specs: ["Solid walnut", "Fits 4–6 pens", "300 × 60 × 15mm", "Felt-lined grooves"]
  },
  {
    id: 9,
    title: "Canvas Zip Pouch",
    category: "Storage",
    material: "Vegetable-tanned leather",
    price: 22,
    oldPrice: null,
    badge: "Studio pick",
    emoji: "🎒",
    thumb: "thumb-3",
    desc: "Waxed canvas pouch with a leather zip pull.",
    longDesc: "Waxed canvas exterior with a water-resistant coating, finished with a veg-tanned leather zip pull and base patch. Big enough for a pen, a folded refill pack and a set of sticky notes.",
    specs: ["Waxed canvas", "Leather zip pull & base", "180 × 100mm", "Water-resistant coating"]
  }
];

/* Helper: find product by id */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}
