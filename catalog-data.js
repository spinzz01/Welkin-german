// Complete Wellkin German Catalogue Data
// S. No. 1–230 from the 21-page Wellkin German Catalogue (S. No. 3 omitted in printed source).
// S. No. 231–330: Extended Wellkin German Architectural Hardware Series.

window.WELKIN_CATEGORIES = [
  {
    id: "kitchen",
    name: "Kitchen Accessories",
    shortName: "Kitchen",
    desc: "Corners, dish racks, rolling shutters, pull-downs, plate fitments & cutlery organizers.",
    image: "assets/hero-kitchen.jpg"
  },
  {
    id: "pantry",
    name: "Pantry & Tall Units",
    shortName: "Pantry & Tall",
    desc: "Wooden, satin & glass pantries, side-mount tall units, rotating tall unit & bottle pull-outs.",
    image: "assets/corner-pantry.jpg"
  },
  {
    id: "drawers",
    name: "Drawer Systems & Channels",
    shortName: "Drawers & Slides",
    desc: "Telescopic channels (35–80 kg), under-mount slides, slim & glass box drawers, and cutlery trays.",
    image: "assets/drawer-system.jpg"
  },
  {
    id: "hinges",
    name: "Hinges, Lift-Ups & Sliding",
    shortName: "Hinges & Motion",
    desc: "2D/3D/SS & thick-door hinges, matte black series, gas springs (50–120N), bifolds & sliding tracks.",
    image: "assets/hinges-handles.jpg"
  },
  {
    id: "wardrobe",
    name: "Wardrobe Accessories",
    shortName: "Wardrobe",
    desc: "Jewellery boxes, glass & rattan baskets, trouser, saree, tie & shoe pull-outs, uplifters & iron boards.",
    image: "assets/wardrobe-accessories.jpg"
  },
  {
    id: "profiles",
    name: "Aluminium Profiles",
    shortName: "Profiles",
    desc: "G/J/F & full-height handles, 22/45/50 mm glass frames, Gola channels, LED profiles, inlays & sink profiles.",
    image: "assets/aluminium-profiles.jpg"
  },
  {
    id: "hardware",
    name: "Door, Bins & Fittings",
    shortName: "Door & Fittings",
    desc: "Hydraulic door closers, door magnets, stoppers, waste bins, bed fittings, skirting, push catchers & jointers.",
    image: "assets/hinges-handles.jpg"
  }
];

window.WELKIN_PRODUCTS = [
  // ---------- Page 01: Kitchen Corners & Dish Racks ----------
  {
    id: "s-corner",
    name: "S. Corner",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "01",
    image: "assets/products/s-corner.jpg",
    summary: "Swing-out S-shaped corner storage tray system designed for easy reach inside blind kitchen cabinets.",
    variants: [{ sno: "1", spec: "Standard" }]
  },
  {
    id: "s-corner-dark-grey",
    name: "S. Corner Dark Grey",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "01",
    image: "assets/products/s-corner-dark-grey.jpg",
    summary: "Dark grey finish S-shaped swing-out corner unit matching contemporary anthracite cabinetry.",
    variants: [{ sno: "2", spec: "Dark Grey" }]
  },
  {
    id: "universal-magic-corner",
    name: "Universal Magic Corner",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "01",
    image: "assets/products/universal-magic-corner.jpg",
    summary: "Multi-basket articulated corner pull-out bringing deep blind-corner storage smoothly forward.",
    variants: [
      { sno: "4", spec: "Wooden", image: "assets/products/universal-magic-corner.jpg" },
      { sno: "5", spec: "Dark Grey", image: "assets/products/universal-magic-corner-dark-grey.jpg" },
      { sno: "6", spec: "Glass", image: "assets/products/universal-magic-corner-glass.jpg" }
    ]
  },
  {
    id: "wooden-carousel",
    name: "Wooden Carousel",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "01",
    image: "assets/products/wooden-carousel.jpg",
    summary: "Two-tier revolving corner carousel with wooden-base trays for effortless jar and utensil access.",
    variants: [
      { sno: "7", spec: "800 mm" },
      { sno: "8", spec: "900 mm" }
    ]
  },
  {
    id: "dish-rack",
    name: "Dish Rack (GTPT)",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "01",
    image: "assets/products/dish-rack.jpg",
    summary: "Overhead cabinet dish drying rack with separate plate, cup, and utensil tiers.",
    variants: [
      { sno: "9", spec: "600 mm" },
      { sno: "10", spec: "700 mm" },
      { sno: "11", spec: "800 mm" },
      { sno: "12", spec: "900 mm" },
      { sno: "13", spec: "1000 mm" }
    ]
  },

  // ---------- Pages 02–04: Pantry & Tall Units ----------
  {
    id: "wooden-pantry-chrome",
    name: "Wooden Pantry Chrome",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "02",
    image: "assets/products/wooden-pantry-chrome.jpg",
    summary: "Tall 12-basket chrome-rail pantry unit with wooden base trays and door-mounted storage.",
    variants: [
      { sno: "14", spec: "12 × 450 mm" },
      { sno: "15", spec: "12 × 600 mm" }
    ]
  },
  {
    id: "wooden-pantry-dark-grey",
    name: "Wooden Pantry Dark Grey",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "02",
    image: "assets/products/wooden-pantry-dark-grey.jpg",
    summary: "Tall 12-basket pantry unit finished in refined dark grey for modern modular kitchens.",
    variants: [
      { sno: "16", spec: "12 × 450 mm" },
      { sno: "17", spec: "12 × 600 mm" }
    ]
  },
  {
    id: "satin-pantry",
    name: "Satin Pantry",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "02",
    image: "assets/products/satin-pantry.jpg",
    summary: "Solid-side satin steel 12-basket tall pantry system built for heavy dry grocery loads.",
    variants: [
      { sno: "18", spec: "12 × 450 mm" },
      { sno: "19", spec: "12 × 600 mm" }
    ]
  },
  {
    id: "glass-pantry-bidding",
    name: "Glass Pantry (With Beading)",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "03",
    image: "assets/products/glass-pantry-bidding.jpg",
    summary: "Full-height glass-side pantry unit with protective beading rails for clear shelf visibility.",
    variants: [
      { sno: "20", spec: "12 × 450 mm" },
      { sno: "21", spec: "12 × 600 mm" }
    ]
  },
  {
    id: "glass-tall-unit-side-mount",
    name: "Glass Tall Unit Side Mount",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "03",
    image: "assets/products/glass-tall-unit-side-mount.jpg",
    summary: "Slim side-mounted pull-out glass tall unit ideal for narrow modular kitchen niches.",
    variants: [
      { sno: "22", spec: "200 mm" },
      { sno: "23", spec: "250 mm" }
    ]
  },
  {
    id: "glass-tall-unit",
    name: "Glass Tall Unit",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "03",
    image: "assets/products/glass-tall-unit.jpg",
    summary: "Six-tier glass-sided tall larder pull-out engineered for deep vertical kitchen cabinets.",
    variants: [{ sno: "24", spec: "400 mm" }]
  },
  {
    id: "glass-tall-unit-rotating",
    name: "Glass Tall Unit Rotating",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "04",
    image: "assets/products/glass-tall-unit-rotating.jpg",
    summary: "Rotating tall glass larder unit giving quick 360-degree access to jars, bottles, and packets.",
    variants: [{ sno: "25", spec: "400 mm" }]
  },

  // ---------- Page 04: Metal Box & Slim Box ----------
  {
    id: "box-drawer-dark-grey-square",
    name: "Box Drawer Dark Grey Square",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "04",
    image: "assets/products/box-drawer-dark-grey-square.jpg",
    summary: "Square-rail double-wall metal drawer box finished in modern dark grey for smooth soft-close storage.",
    variants: [
      { sno: "26", spec: "500 × 4\"" },
      { sno: "27", spec: "500 × 6\"" },
      { sno: "28", spec: "500 × 8\"" }
    ]
  },
  {
    id: "box-drawer-white-square",
    name: "Box Drawer White Square",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "04",
    image: "assets/products/box-drawer-white-square.jpg",
    summary: "Clean white square-rail metal drawer system tailored for bright, minimalist kitchen layouts.",
    variants: [
      { sno: "29", spec: "500 × 4\"" },
      { sno: "30", spec: "500 × 6\"" },
      { sno: "31", spec: "500 × 8\"" }
    ]
  },
  {
    id: "slim-box-dark-grey",
    name: "Slim Box Dark Grey",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "04",
    image: "assets/products/slim-box-dark-grey.jpg",
    summary: "Ultra-slim side-wall metal drawer system maximizing internal storage width across four heights.",
    variants: [
      { sno: "32", spec: "350 / 400 / 450 / 500 × 4\"" },
      { sno: "33", spec: "350 / 400 / 450 / 500 × 6\"" },
      { sno: "34", spec: "350 / 400 / 450 / 500 × 8\"" },
      { sno: "35", spec: "350 / 400 / 450 / 500 × 10\"" }
    ]
  },

  // ---------- Page 05: Rolling Shutters & Cutlery Trays ----------
  {
    id: "pvc-rolling-shutter",
    name: "PVC Rolling Shutter (Metal Body)",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "05",
    image: "assets/products/pvc-rolling-shutter.jpg",
    summary: "Vertical tambour appliance-garage shutter with sturdy metal body for 450 mm & 600 mm cabinets.",
    variants: [
      { sno: "36", spec: "Silver (450 / 600 mm)" },
      { sno: "37", spec: "Black (450 / 600 mm)" },
      { sno: "38", spec: "White (450 / 600 mm)" }
    ]
  },
  {
    id: "real-aluminium-rolling-shutter",
    name: "Real Aluminium Rolling Shutter (Metal Body)",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "05",
    image: "assets/products/real-aluminium-rolling-shutter.jpg",
    summary: "Premium anodized aluminium slatted rolling shutter for streamlined overhead appliance enclosures.",
    variants: [{ sno: "39", spec: "Anodized (450 / 600 mm)" }]
  },
  {
    id: "glass-rolling-shutter",
    name: "Glass Rolling Shutter (600 mm)",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "05",
    image: "assets/products/glass-rolling-shutter.jpg",
    summary: "Contemporary glass-slat rolling shutter designed for 600 mm appliance cabinets.",
    variants: [
      { sno: "40", spec: "Black" },
      { sno: "41", spec: "White" },
      { sno: "42", spec: "Frosted" }
    ]
  },
  {
    id: "pvc-cutlery-tray",
    name: "PVC Cutlery Tray",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "05",
    image: "assets/products/pvc-cutlery-tray.jpg",
    summary: "Molded multi-compartment drawer organizer tray keeping spoons, forks, and knives neatly sorted.",
    variants: [
      { sno: "43", spec: "450 mm" },
      { sno: "44", spec: "500 mm" },
      { sno: "45", spec: "600 mm" },
      { sno: "46", spec: "700 mm" },
      { sno: "47", spec: "800 mm" },
      { sno: "48", spec: "900 mm" }
    ]
  },

  // ---------- Page 06: Bottle Pull-Outs (BPO) ----------
  {
    id: "satin-bpo-2-shelf",
    name: "Satin BPO — 2 Shelf",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "06",
    image: "assets/products/satin-bpo-2-shelf.jpg",
    summary: "Two-tier satin steel bottle pull-out for oils, sauces, and tall spice bottles near the hob.",
    variants: [
      { sno: "49", spec: "150 mm" },
      { sno: "50", spec: "200 mm" },
      { sno: "51", spec: "250 mm" },
      { sno: "52", spec: "300 mm" }
    ]
  },
  {
    id: "satin-bpo-3-shelf",
    name: "Satin BPO — 3 Shelf",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "06",
    image: "assets/products/satin-bpo-3-shelf.jpg",
    summary: "Three-tier satin bottle pull-out maximizing vertical base-cabinet storage for jars and bottles.",
    variants: [{ sno: "53", spec: "300 mm" }]
  },
  {
    id: "wooden-bpo-chrome",
    name: "Wooden BPO Chrome (Side Mount)",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "06",
    image: "assets/products/wooden-bpo-chrome.jpg",
    summary: "Side-mounted bottle pull-out pairing wooden base shelves with chrome guard rails.",
    variants: [
      { sno: "54", spec: "200 mm" },
      { sno: "55", spec: "250 mm" },
      { sno: "56", spec: "300 mm" }
    ]
  },
  {
    id: "wooden-bpo-dark-grey",
    name: "Wooden BPO Dark Grey (Side Mount)",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "06",
    image: "assets/products/wooden-bpo-dark-grey.jpg",
    summary: "Side-mounted dark grey bottle pull-out complementing matte anthracite kitchen interiors.",
    variants: [
      { sno: "57", spec: "200 mm" },
      { sno: "58", spec: "250 mm" },
      { sno: "59", spec: "300 mm" }
    ]
  },
  {
    id: "glass-bpo-side-mounted",
    name: "Glass BPO Side Mounted",
    category: "pantry",
    section: "Kitchen Accessories",
    page: "06",
    image: "assets/products/glass-bpo-side-mounted.jpg",
    summary: "Streamlined side-mounted glass-panel bottle pull-out combining clean styling with easy cleaning.",
    variants: [
      { sno: "60", spec: "200 mm" },
      { sno: "61", spec: "250 mm" },
      { sno: "62", spec: "300 mm" }
    ]
  },

  // ---------- Page 07: Pull-Downs, Wicker, Anti-Skid & Sliding ----------
  {
    id: "pull-down-glass",
    name: "Pull Down Glass",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "07",
    image: "assets/products/pull-down-glass.jpg",
    summary: "Overhead cabinet elevator rack with glass-rail shelves lowering high items smoothly to eye level.",
    variants: [
      { sno: "63", spec: "600 mm" },
      { sno: "64", spec: "900 mm" }
    ]
  },
  {
    id: "pull-down-wire",
    name: "Pull Down Wire",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "07",
    image: "assets/products/pull-down-wire.jpg",
    summary: "Two-tier wire pull-down basket making tall upper wall cabinets comfortable to reach.",
    variants: [
      { sno: "65", spec: "600 mm" },
      { sno: "66", spec: "900 mm" }
    ]
  },
  {
    id: "wicker-basket",
    name: "Wicker Basket",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "07",
    image: "assets/products/wicker-basket.jpg",
    summary: "Breathable woven wooden-frame basket ideal for storing potatoes, onions, and fresh produce.",
    variants: [
      { sno: "67", spec: "450 mm" },
      { sno: "68", spec: "600 mm" }
    ]
  },
  {
    id: "anti-skid-mat-roll",
    name: "Anti Skid Mat Roll",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "07",
    image: "assets/products/anti-skid-mat-roll.jpg",
    summary: "Protective non-slip drawer liner roll preventing utensils, jars, and dishes from shifting.",
    variants: [{ sno: "69", spec: "500 mm × 20 mtr" }]
  },
  {
    id: "new-sliding-system",
    name: "New Sliding Door System",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "07",
    image: "assets/products/new-sliding-system.jpg",
    summary: "Heavy-duty wardrobe sliding door roller fitting kit built for smooth shutter movement.",
    variants: [{ sno: "70", spec: "Standard" }]
  },

  // ---------- Page 08: Reversible Sliding, Track & Hinges ----------
  {
    id: "new-sliding-system-reversible",
    name: "New Sliding Door System (Reversible)",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "08",
    image: "assets/products/new-sliding-system-reversible.jpg",
    summary: "Reversible sliding door hardware set offering flexible installation for dual-panel shutters.",
    variants: [{ sno: "71", spec: "Standard" }]
  },
  {
    id: "sliding-track",
    name: "Sliding Track",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "08",
    image: "assets/products/sliding-track.jpg",
    summary: "Precision extruded aluminium track rail designed for smooth wardrobe sliding door travel.",
    variants: [
      { sno: "72", spec: "8 Feet" },
      { sno: "73", spec: "13 Feet" }
    ]
  },
  {
    id: "2d-hinge",
    name: "2D Hinge",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "08",
    image: "assets/products/2d-hinge.jpg",
    summary: "Concealed soft-close 2-way adjustable cabinet hinge for everyday modular shutters.",
    variants: [{ sno: "74", spec: "Standard" }]
  },
  {
    id: "3d-hinge",
    name: "3D Hinge",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "08",
    image: "assets/products/3d-hinge.jpg",
    summary: "Concealed 3-way adjustable soft-close hinge enabling crisp door gap and depth alignment.",
    variants: [{ sno: "75", spec: "Standard" }]
  },
  {
    id: "3d-ss-hinge",
    name: "3D SS Hinge",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "08",
    image: "assets/products/3d-ss-hinge.jpg",
    summary: "Stainless steel 3D adjustable concealed hinge suited for humid sink zones and coastal homes.",
    variants: [{ sno: "76", spec: "Stainless Steel" }]
  },
  {
    id: "135-deg-pie-hinge",
    name: "135 Deg Pie Hinge",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "08",
    image: "assets/products/135-deg-pie-hinge.jpg",
    summary: "Wide-angle 135-degree pie hinge built for bi-fold corner kitchen cabinet shutters.",
    variants: [{ sno: "77", spec: "135°" }]
  },

  // ---------- Page 09: Corner Hinge, Gas Shockers, Bifolds & Wooden Cutlery ----------
  {
    id: "165-deg-corner-hinge",
    name: "165 Deg Corner Hinge (Normal)",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "09",
    image: "assets/products/165-deg-corner-hinge.jpg",
    summary: "Extra-wide 165-degree corner hinge allowing unobstructed opening on blind-corner cabinets.",
    variants: [{ sno: "78", spec: "165° Normal" }]
  },
  {
    id: "gas-shocker",
    name: "Gas Shocker",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "09",
    image: "assets/products/gas-shocker.jpg",
    summary: "Hydraulic gas lift stay for smooth upward-opening overhead kitchen cabinet doors.",
    variants: [{ sno: "79", spec: "5 KG / 10 KG / 15 KG / 20 KG" }]
  },
  {
    id: "gas-shocker-soft-close",
    name: "Gas Shocker Soft Close",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "09",
    image: "assets/products/gas-shocker-soft-close.jpg",
    summary: "Soft-closing pneumatic gas lift stay preventing overhead flap doors from slamming.",
    variants: [{ sno: "80", spec: "5 KG / 10 KG" }]
  },
  {
    id: "bifold",
    name: "Bifold Lift System",
    category: "hinges",
    section: "Kitchen Accessories",
    page: "09",
    image: "assets/products/bifold.jpg",
    summary: "Compact folding lift-up hardware keeping two-panel overhead doors smoothly suspended.",
    variants: [
      { sno: "81", spec: "7–8 KG (Standard)" },
      { sno: "82", spec: "10–11 KG (Heavy)" }
    ]
  },
  {
    id: "wooden-cutlery-adjustable",
    name: "Wooden Cutlery Adjustable",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "09",
    image: "assets/products/wooden-cutlery-adjustable.jpg",
    summary: "Expandable natural-wood cutlery tray adapting cleanly across multiple drawer widths.",
    variants: [
      { sno: "83", spec: "450–600 mm" },
      { sno: "84", spec: "600–900 mm" }
    ]
  },

  // ---------- Page 10: Skirting, Bed Fittings & Cup Fitment ----------
  {
    id: "skirting-silver",
    name: "Skirting Silver",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "10",
    image: "assets/products/skirting-silver.jpg",
    summary: "Brushed silver modular kitchen plinth skirting strip sealing under-cabinet gaps cleanly.",
    variants: [
      { sno: "85", spec: "100 mm" },
      { sno: "86", spec: "150 mm" }
    ]
  },
  {
    id: "skirting-black",
    name: "Skirting Black",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "10",
    image: "assets/products/skirting-black.jpg",
    summary: "Matte black toe-kick skirting profile matching dark kitchen bases and plinth legs.",
    variants: [
      { sno: "87", spec: "100 mm" },
      { sno: "88", spec: "150 mm" }
    ]
  },
  {
    id: "skirting-flexible-connector-silver",
    name: "Skirting Flexible Connector Silver",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "10",
    image: "assets/products/skirting-flexible-connector-silver.jpg",
    summary: "Flexible corner joiner linking silver kitchen skirting strips seamlessly around angles.",
    variants: [
      { sno: "89", spec: "100 mm" },
      { sno: "90", spec: "150 mm" }
    ]
  },
  {
    id: "skirting-flexible-connector-black",
    name: "Skirting Flexible Connector Black",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "10",
    image: "assets/products/skirting-flexible-connector-black.jpg",
    summary: "Flexible black corner joiner designed for clean turns on dark plinth skirting runs.",
    variants: [
      { sno: "91", spec: "100 mm" },
      { sno: "92", spec: "150 mm" }
    ]
  },
  {
    id: "bed-fitting",
    name: "Hydraulic Bed Fitting",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "10",
    image: "assets/products/bed-fitting.jpg",
    summary: "Heavy-duty steel lift mechanism turning storage bed boxes into effortless daily access.",
    variants: [
      { sno: "93", spec: "3 mm · 1 mtr (100 / 120 KG)" },
      { sno: "94", spec: "3 mm · 1.5 mtr (150 / 200 KG)" },
      { sno: "95", spec: "5 mm · 1.5 mtr (150 / 200 KG)" }
    ]
  },
  {
    id: "abs-cup-fitment",
    name: "ABS Cup Fitment",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "10",
    image: "assets/products/abs-cup-fitment.jpg",
    summary: "Durable ABS drawer insert rail designed to hold cups and saucers upright without rattling.",
    variants: [{ sno: "96", spec: "Standard" }]
  },

  // ---------- Page 11: Plate & Thali Fitments ----------
  {
    id: "abs-plate-fitment",
    name: "ABS Plate Fitment",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "11",
    image: "assets/products/abs-plate-fitment.jpg",
    summary: "Structured ABS drawer divider engineered for orderly vertical plate storage.",
    variants: [{ sno: "97", spec: "Standard" }]
  },
  {
    id: "dish-plate-holder",
    name: "Dish Plate Holder",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "11",
    image: "assets/products/dish-plate-holder.jpg",
    summary: "Adjustable stacked dish holder keeping everyday dinner plates secure inside deep drawers.",
    variants: [{ sno: "98", spec: "Standard" }]
  },
  {
    id: "premium-plate-rack",
    name: "Premium Plate Rack",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "11",
    image: "assets/products/premium-plate-rack.jpg",
    summary: "High-capacity coated plate organizer insert tailored for heavy ceramic and steel plates.",
    variants: [{ sno: "99", spec: "Standard" }]
  },
  {
    id: "rubber-coated-wire-cup-fitment",
    name: "Rubber Coated Wire Cup Fitment",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "11",
    image: "assets/products/rubber-coated-wire-cup-fitment.jpg",
    summary: "Cushioned rubber-coated wire rack protecting delicate cups and mugs inside drawers.",
    variants: [{ sno: "100", spec: "Standard" }]
  },
  {
    id: "rubber-coated-wire-plate-fitment",
    name: "Rubber Coated Wire Plate Fitment",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "11",
    image: "assets/products/rubber-coated-wire-plate-fitment.jpg",
    summary: "Anti-scratch wire plate insert reducing noise and movement when drawers slide shut.",
    variants: [{ sno: "101", spec: "Standard" }]
  },
  {
    id: "rubber-coated-wire-thali-fitment",
    name: "Rubber Coated Wire Thali Fitment",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "11",
    image: "assets/products/rubber-coated-wire-thali-fitment.jpg",
    summary: "Tall-slot rubber-coated rack built specifically for wide Indian thalis and dinner plates.",
    variants: [{ sno: "102", spec: "Standard" }]
  },

  // ---------- Page 12: Door Seal, Leg, Under-Mount Slides & Push Catcher ----------
  {
    id: "door-seal-heavy",
    name: "Door Seal Heavy",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "12",
    image: "assets/products/door-seal-heavy.jpg",
    summary: "Bottom door draft and dust seal strip in heavy-duty 3.5 ft length.",
    variants: [{ sno: "103", spec: "3.5 Ft Heavy" }]
  },
  {
    id: "pvc-leg-imported",
    name: "PVC Leg Imported",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "12",
    image: "assets/products/pvc-leg-imported.jpg",
    summary: "Height-adjustable heavy-duty PVC modular cabinet plinth leg for steady floor leveling.",
    variants: [{ sno: "104", spec: "Heavy" }]
  },
  {
    id: "wooden-undermount-channel",
    name: "Wooden Under-Mount Channel",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "12",
    image: "assets/products/wooden-undermount-channel.jpg",
    summary: "Concealed under-mount runner built for smooth-glide wooden kitchen drawers.",
    variants: [
      { sno: "105", spec: "12\"" },
      { sno: "106", spec: "14\"" },
      { sno: "107", spec: "16\"" },
      { sno: "108", spec: "18\"" },
      { sno: "109", spec: "20\"" }
    ]
  },
  {
    id: "sheet-basket-undermount",
    name: "Sheet Basket Under-Mount Channel",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "12",
    image: "assets/products/sheet-basket-undermount.jpg",
    summary: "Heavy-duty concealed under-mount channel crafted for sheet-metal kitchen baskets.",
    variants: [{ sno: "110", spec: "20\"" }]
  },
  {
    id: "wire-basket-undermount",
    name: "Wire Basket Under-Mount Channel",
    category: "drawers",
    section: "Kitchen Accessories",
    page: "12",
    image: "assets/products/wire-basket-undermount.jpg",
    summary: "Precision under-mount slide tailored for smooth steel wire drawer baskets.",
    variants: [{ sno: "111", spec: "20\"" }]
  },
  {
    id: "push-catcher-pvc",
    name: "Push Catcher PVC",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "12",
    image: "assets/products/push-catcher-pvc.jpg",
    summary: "Push-to-open PVC tip-on latch enabling clean handleless shutter operation.",
    variants: [{ sno: "112", spec: "Standard" }]
  },

  // ---------- Page 13: Fasteners & Small Hardware ----------
  {
    id: "push-catcher-ss-big",
    name: "Push Catcher SS Big",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "13",
    image: "assets/products/push-catcher-ss-big.jpg",
    summary: "Large stainless steel push-to-open magnetic catcher for heavy handleless doors.",
    variants: [{ sno: "113", spec: "Standard" }]
  },
  {
    id: "box-hanging-bracket",
    name: "Box Hanging Bracket",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "13",
    image: "assets/products/box-hanging-bracket.jpg",
    summary: "Concealed wall-unit suspension bracket set with mounting plate for modular cabinets.",
    variants: [{ sno: "114", spec: "Standard" }]
  },
  {
    id: "minifix",
    name: "Minifix Connector",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "13",
    image: "assets/products/minifix.jpg",
    summary: "Cam-lock knockdown furniture connector kit for rigid, invisible modular carcass joinery.",
    variants: [{ sno: "115", spec: "Standard" }]
  },
  {
    id: "dowel",
    name: "Wooden Dowel",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "13",
    image: "assets/products/dowel.jpg",
    summary: "Fluted hardwood alignment dowels for precise cabinet and wardrobe board assembly.",
    variants: [{ sno: "116", spec: "8 × 40 mm" }]
  },
  {
    id: "acrylic-shelf-pin",
    name: "Acrylic Shelf Pin",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "13",
    image: "assets/products/acrylic-shelf-pin.jpg",
    summary: "Discreet clear acrylic shelf support pegs suited for glass and wooden interior shelves.",
    variants: [{ sno: "117", spec: "Standard" }]
  },
  {
    id: "l-button",
    name: "L Button",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "13",
    image: "assets/products/l-button.jpg",
    summary: "Compact metal L-shaped shelf support bracket with cushioned top pad.",
    variants: [{ sno: "118", spec: "Standard" }]
  },

  // ---------- Page 14: Jointers, Waste Bins & Door Straightener ----------
  {
    id: "jointer",
    name: "Cabinet Jointer Screw",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "14",
    image: "assets/products/jointer.jpg",
    summary: "Interlocking barrel-and-screw cabinet connector bolts for flush side-by-side unit assembly.",
    variants: [
      { sno: "119", spec: "22 mm" },
      { sno: "120", spec: "27 mm" },
      { sno: "121", spec: "32 mm" },
      { sno: "122", spec: "37 mm" }
    ]
  },
  {
    id: "autolid-waste-bin",
    name: "Autolid Waste Bin",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "14",
    image: "assets/products/autolid-waste-bin.jpg",
    summary: "Door-mounted stainless steel under-sink bin whose lid opens automatically with the shutter.",
    variants: [
      { sno: "123", spec: "8 LTR" },
      { sno: "124", spec: "14 LTR" }
    ]
  },
  {
    id: "sliding-waste-bin",
    name: "Sliding Waste Bin",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "14",
    image: "assets/products/sliding-waste-bin.jpg",
    summary: "Dual-compartment under-sink pull-out dustbin separating dry and wet waste cleanly.",
    variants: [{ sno: "125", spec: "22 LTR" }]
  },
  {
    id: "sliding-waste-bin-soft-close",
    name: "Sliding Waste Bin Soft Close",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "14",
    image: "assets/products/sliding-waste-bin-soft-close.jpg",
    summary: "High-capacity soft-closing pull-out kitchen waste bin for larger family kitchens.",
    variants: [{ sno: "126", spec: "40 LTR" }]
  },
  {
    id: "door-straightener",
    name: "Door Straightener",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "14",
    image: "assets/products/door-straightener.jpg",
    summary: "Tension rod door straightener keeping tall wardrobe shutters flat and warp-free.",
    variants: [{ sno: "127", spec: "Standard" }]
  },

  // ---------- Pages 15–16: Wardrobe Accessories ----------
  {
    id: "decoration-shelf",
    name: "Decoration / Jewellery Shelf",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "15",
    image: "assets/products/decoration-shelf.jpg",
    summary: "Soft-lined divided wardrobe organizer tray for watches, jewelry, belts, and daily accessories.",
    variants: [
      { sno: "128", spec: "600 mm" },
      { sno: "129", spec: "900 mm" }
    ]
  },
  {
    id: "rattan-basket",
    name: "Rattan Basket",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "15",
    image: "assets/products/rattan-basket.jpg",
    summary: "Breathable woven rattan-style pull-out wardrobe basket for folded garments and linens.",
    variants: [
      { sno: "130", spec: "600 mm" },
      { sno: "131", spec: "900 mm" }
    ]
  },
  {
    id: "trouser-rack",
    name: "Trouser Rack",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "15",
    image: "assets/products/trouser-rack.jpg",
    summary: "Full-extension pull-out wardrobe trouser organizer keeping formal wear crease-free.",
    variants: [
      { sno: "132", spec: "600 mm" },
      { sno: "133", spec: "900 mm" }
    ]
  },
  {
    id: "shoe-rack",
    name: "Shoe Rack",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "15",
    image: "assets/products/shoe-rack.jpg",
    summary: "Slanted pull-out wardrobe shoe tray keeping footwear neat, aired, and easy to pick.",
    variants: [
      { sno: "134", spec: "600 mm" },
      { sno: "135", spec: "900 mm" }
    ]
  },
  {
    id: "wardrobe-uplifter",
    name: "Wardrobe Uplifter",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "15",
    image: "assets/products/wardrobe-uplifter.jpg",
    summary: "Pull-down hydraulic closet rod bringing high wardrobe hanging space comfortably within reach.",
    variants: [{ sno: "136", spec: "Standard" }]
  },
  {
    id: "iron-board",
    name: "Pull-Out Iron Board",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "15",
    image: "assets/products/iron-board.jpg",
    summary: "Space-saving foldable ironing board that slides smoothly out of a wardrobe shelf bay.",
    variants: [{ sno: "137", spec: "Standard" }]
  },
  {
    id: "single-trouser-rack",
    name: "Single Trouser Rack",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "15",
    image: "assets/products/single-trouser-rack.jpg",
    summary: "Compact side-mounted single-arm pull-out rack for narrower wardrobe bays.",
    variants: [{ sno: "138", spec: "Standard" }]
  },
  {
    id: "double-trouser-rack",
    name: "Double Trouser Rack",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "16",
    image: "assets/products/double-trouser-rack.jpg",
    summary: "Twin-side pull-out trouser holder doubling hanger capacity inside compact closets.",
    variants: [{ sno: "139", spec: "Standard" }]
  },
  {
    id: "revolving-shoe-rack",
    name: "Revolving Shoe Rack",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "16",
    image: "assets/products/revolving-shoe-rack.jpg",
    summary: "360-degree rotating vertical shoe tower maximizing footwear storage in tight wardrobe corners.",
    variants: [
      { sno: "140", spec: "8 Layer" },
      { sno: "141", spec: "12 Layer" }
    ]
  },
  {
    id: "cloth-hanging-rack",
    name: "Cloth Hanging Rack",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "16",
    image: "assets/products/cloth-hanging-rack.jpg",
    summary: "Top-mounted extendable valet rail ideal for shallow wardrobes and daily outfit prep.",
    variants: [{ sno: "142", spec: "Standard" }]
  },
  {
    id: "hanging-rod",
    name: "Wardrobe Hanging Rod",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "16",
    image: "assets/products/hanging-rod.jpg",
    summary: "Strong aluminium wardrobe hanger rod supplied in standard 3-metre length.",
    variants: [{ sno: "143", spec: "3 MTR" }]
  },
  {
    id: "rod-bracket",
    name: "Rod Bracket",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "16",
    image: "assets/products/rod-bracket.jpg",
    summary: "Matching side support bracket pair engineered to hold the wardrobe hanging rod securely.",
    variants: [{ sno: "144", spec: "Set" }]
  },

  // ---------- Pages 17–21: Aluminium Profiles ----------
  {
    id: "g-profile-1kg",
    name: "G Profile 1 KG",
    category: "profiles",
    section: "Profiles",
    page: "17",
    image: "assets/products/g-profile-1kg.jpg?v=4",
    profileShape: "g-profile",
    summary: "Lightweight extruded aluminium G-handle shutter edge profile in six designer finishes.",
    variants: [
      { sno: "145", spec: "Anodized Matt", image: "assets/products/finishes/g-1kg-anodized-matt.jpg?v=4" },
      { sno: "146", spec: "Rose Gold", image: "assets/products/finishes/g-1kg-rose-gold.jpg?v=4" },
      { sno: "147", spec: "Brush Gold", image: "assets/products/finishes/g-1kg-brush-gold.jpg?v=4" },
      { sno: "148", spec: "Black", image: "assets/products/finishes/g-1kg-black.jpg?v=4" },
      { sno: "149", spec: "Iron Grey", image: "assets/products/finishes/g-1kg-iron-grey.jpg?v=4" },
      { sno: "150", spec: "SS Brush", image: "assets/products/finishes/g-1kg-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "g-profile-1-2kg",
    name: "G Profile 1.2 KG",
    category: "profiles",
    section: "Profiles",
    page: "17",
    image: "assets/products/g-profile-1-2kg.jpg?v=4",
    profileShape: "g-profile",
    summary: "Heavier-gauge 1.2 kg aluminium G-profile for extra rigidity on wide drawers and shutters.",
    variants: [
      { sno: "151", spec: "Anodized Matt", image: "assets/products/finishes/g-1-2kg-anodized-matt.jpg?v=4" },
      { sno: "152", spec: "Rose Gold", image: "assets/products/finishes/g-1-2kg-rose-gold.jpg?v=4" },
      { sno: "153", spec: "Brush Gold", image: "assets/products/finishes/g-1-2kg-brush-gold.jpg?v=4" },
      { sno: "154", spec: "Black", image: "assets/products/finishes/g-1-2kg-black.jpg?v=4" },
      { sno: "155", spec: "Iron Grey", image: "assets/products/finishes/g-1-2kg-iron-grey.jpg?v=4" },
      { sno: "156", spec: "SS Brush", image: "assets/products/finishes/g-1-2kg-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "45mm-glass-profile-no-seal",
    name: "45 mm Glass Profile (Without Seal)",
    category: "profiles",
    section: "Profiles",
    page: "17",
    image: "assets/products/45mm-glass-profile-no-seal.jpg?v=4",
    profileShape: "glass-45",
    summary: "Wide architectural 45 mm glass shutter frame profile without rubber seal.",
    variants: [
      { sno: "157", spec: "Anodized Matt", image: "assets/products/finishes/glass-45-anodized-matt.jpg?v=4" },
      { sno: "158", spec: "Rose Gold", image: "assets/products/finishes/glass-45-rose-gold.jpg?v=4" },
      { sno: "159", spec: "Brush Gold", image: "assets/products/finishes/glass-45-brush-gold.jpg?v=4" },
      { sno: "160", spec: "Black", image: "assets/products/finishes/glass-45-black.jpg?v=4" },
      { sno: "161", spec: "Iron Grey", image: "assets/products/finishes/glass-45-iron-grey.jpg?v=4" },
      { sno: "162", spec: "SS Brush", image: "assets/products/finishes/glass-45-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "45mm-handle-profile-no-seal",
    name: "45 mm Handle Profile (Without Seal)",
    category: "profiles",
    section: "Profiles",
    page: "17",
    image: "assets/products/45mm-handle-profile-no-seal.jpg?v=4",
    profileShape: "handle-45",
    summary: "Integrated handle-edge 45 mm glass frame profile for clean grip-free cabinet fronts.",
    variants: [
      { sno: "163", spec: "Anodized Matt", image: "assets/products/finishes/handle-45-anodized-matt.jpg?v=4" },
      { sno: "164", spec: "Rose Gold", image: "assets/products/finishes/handle-45-rose-gold.jpg?v=4" },
      { sno: "165", spec: "Brush Gold", image: "assets/products/finishes/handle-45-brush-gold.jpg?v=4" },
      { sno: "166", spec: "Black", image: "assets/products/finishes/handle-45-black.jpg?v=4" },
      { sno: "167", spec: "Iron Grey", image: "assets/products/finishes/handle-45-iron-grey.jpg?v=4" },
      { sno: "168", spec: "SS Brush", image: "assets/products/finishes/handle-45-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "45mm-bindi-handle-no-seal",
    name: "45 mm Bindi Handle (Without Seal)",
    category: "profiles",
    section: "Profiles",
    page: "18",
    image: "assets/products/45mm-bindi-handle-no-seal.jpg?v=4",
    profileShape: "bindi-45",
    summary: "45 mm glass frame profile with rounded Bindi-edge integrated pull grip.",
    variants: [
      { sno: "169", spec: "Anodized Matt", image: "assets/products/finishes/bindi-45-anodized-matt.jpg?v=4" },
      { sno: "170", spec: "Rose Gold", image: "assets/products/finishes/bindi-45-rose-gold.jpg?v=4" },
      { sno: "171", spec: "Brush Gold", image: "assets/products/finishes/bindi-45-brush-gold.jpg?v=4" },
      { sno: "172", spec: "Black", image: "assets/products/finishes/bindi-45-black.jpg?v=4" }
    ]
  },
  {
    id: "22mm-glass-profile",
    name: "22 mm Glass Profile",
    category: "profiles",
    section: "Profiles",
    page: "18",
    image: "assets/products/22mm-glass-profile.jpg?v=4",
    profileShape: "glass-22",
    summary: "Slim 22 mm aluminium frame section for display cabinets and tall glass wardrobe doors.",
    variants: [
      { sno: "173", spec: "Anodized Matt (With Seal)", image: "assets/products/finishes/glass-22-anodized-matt.jpg?v=4" },
      { sno: "174", spec: "Rose Gold (With Seal)", image: "assets/products/finishes/glass-22-rose-gold.jpg?v=4" },
      { sno: "175", spec: "Black (With Seal)", image: "assets/products/finishes/glass-22-black.jpg?v=4" },
      { sno: "176", spec: "Brush Gold (With Seal)", image: "assets/products/finishes/glass-22-brush-gold.jpg?v=4" },
      { sno: "177", spec: "SS Brush (Without Seal)", image: "assets/products/finishes/glass-22-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "22mm-handle-profile",
    name: "22 mm Handle Profile",
    category: "profiles",
    section: "Profiles",
    page: "18",
    image: "assets/products/22mm-handle-profile.jpg?v=4",
    profileShape: "handle-22",
    summary: "Slim 22 mm glass shutter section with built-in vertical pull handle for modern wardrobes.",
    variants: [
      { sno: "178", spec: "Anodized Matt (With Seal)", image: "assets/products/finishes/handle-22-anodized-matt.jpg?v=4" },
      { sno: "179", spec: "Rose Gold (With Seal)", image: "assets/products/finishes/handle-22-rose-gold.jpg?v=4" },
      { sno: "180", spec: "Black (With Seal)", image: "assets/products/finishes/handle-22-black.jpg?v=4" },
      { sno: "181", spec: "Brush Gold (With Seal)", image: "assets/products/finishes/handle-22-brush-gold.jpg?v=4" },
      { sno: "182", spec: "SS Brush (Without Seal)", image: "assets/products/finishes/handle-22-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "50mm-glass-profile",
    name: "50 mm Glass Profile",
    category: "profiles",
    section: "Profiles",
    page: "18",
    image: "assets/products/50mm-glass-profile.jpg?v=4",
    profileShape: "glass-50",
    summary: "Bold 50 mm glass door aluminium frame designed for wide tall shutters and display units.",
    variants: [
      { sno: "183", spec: "Anodized Matt (With Seal)", image: "assets/products/finishes/glass-50-anodized-matt.jpg?v=4" },
      { sno: "184", spec: "Black (With Seal)", image: "assets/products/finishes/glass-50-black.jpg?v=4" },
      { sno: "185", spec: "Rose Gold (With Seal)", image: "assets/products/finishes/glass-50-rose-gold.jpg?v=4" },
      { sno: "186", spec: "SS Brush (Without Seal)", image: "assets/products/finishes/glass-50-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "50mm-handle-profile",
    name: "50 mm Handle Profile",
    category: "profiles",
    section: "Profiles",
    page: "19",
    image: "assets/products/50mm-handle-profile.jpg?v=4",
    profileShape: "handle-50",
    summary: "50 mm architectural frame profile featuring an integrated ergonomic edge handle.",
    variants: [
      { sno: "187", spec: "Anodized Matt (With Seal)", image: "assets/products/finishes/handle-50-anodized-matt.jpg?v=4" },
      { sno: "188", spec: "Black (With Seal)", image: "assets/products/finishes/handle-50-black.jpg?v=4" },
      { sno: "189", spec: "Rose Gold (With Seal)", image: "assets/products/finishes/handle-50-rose-gold.jpg?v=4" },
      { sno: "190", spec: "SS Brush (Without Seal)", image: "assets/products/finishes/handle-50-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "j-gola",
    name: "J Gola Profile",
    category: "profiles",
    section: "Profiles",
    page: "19",
    image: "assets/products/j-gola.jpg?v=4",
    profileShape: "j-gola",
    summary: "Recessed J-shaped Gola channel profile creating crisp shadow-line handleless kitchen counters.",
    variants: [
      { sno: "191", spec: "Anodized Matt", image: "assets/products/finishes/j-gola-anodized-matt.jpg?v=4" },
      { sno: "192", spec: "Rose Gold", image: "assets/products/finishes/j-gola-rose-gold.jpg?v=4" },
      { sno: "193", spec: "Black", image: "assets/products/finishes/j-gola-black.jpg?v=4" },
      { sno: "194", spec: "SS Brush", image: "assets/products/finishes/j-gola-ss-brush.jpg?v=4" },
      { sno: "195", spec: "Brush Gold", image: "assets/products/finishes/j-gola-brush-gold.jpg?v=4" }
    ]
  },
  {
    id: "c-gola",
    name: "C Gola Profile",
    category: "profiles",
    section: "Profiles",
    page: "19",
    image: "assets/products/c-gola.jpg?v=4",
    profileShape: "c-gola",
    summary: "Middle-drawer C-shaped Gola channel enabling effortless top-and-bottom handleless grip.",
    variants: [
      { sno: "196", spec: "Anodized Matt", image: "assets/products/finishes/c-gola-anodized-matt.jpg?v=4" },
      { sno: "197", spec: "Rose Gold", image: "assets/products/finishes/c-gola-rose-gold.jpg?v=4" },
      { sno: "198", spec: "Black", image: "assets/products/finishes/c-gola-black.jpg?v=4" },
      { sno: "199", spec: "SS Brush", image: "assets/products/finishes/c-gola-ss-brush.jpg?v=4" },
      { sno: "200", spec: "Brush Gold", image: "assets/products/finishes/c-gola-brush-gold.jpg?v=4" }
    ]
  },
  {
    id: "top-gola-with-seal",
    name: "Top Gola (With Seal)",
    category: "profiles",
    section: "Profiles",
    page: "19",
    image: "assets/products/top-gola-with-seal.jpg?v=4",
    profileShape: "top-gola",
    summary: "Under-countertop Gola channel complete with seal edge for clean, drip-protected kitchens.",
    variants: [
      { sno: "201", spec: "Anodized Matt", image: "assets/products/finishes/top-gola-anodized-matt.jpg?v=4" },
      { sno: "202", spec: "Black", image: "assets/products/finishes/top-gola-black.jpg?v=4" },
      { sno: "203", spec: "Rose Gold", image: "assets/products/finishes/top-gola-rose-gold.jpg?v=4" },
      { sno: "204", spec: "SS Brush", image: "assets/products/finishes/top-gola-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "j-profile",
    name: "J Profile",
    category: "profiles",
    section: "Profiles",
    page: "20",
    image: "assets/products/j-profile.jpg?v=4",
    profileShape: "j-profile",
    summary: "Minimalist J-curved aluminium edge pull mounted seamlessly onto kitchen and wardrobe shutters.",
    variants: [
      { sno: "205", spec: "Anodized Matt", image: "assets/products/finishes/j-profile-anodized-matt.jpg?v=4" },
      { sno: "206", spec: "Rose Gold", image: "assets/products/finishes/j-profile-rose-gold.jpg?v=4" },
      { sno: "207", spec: "Black", image: "assets/products/finishes/j-profile-black.jpg?v=4" },
      { sno: "208", spec: "SS Brush", image: "assets/products/finishes/j-profile-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "inlay-6mm",
    name: "Decorative Inlay 6 mm",
    category: "profiles",
    section: "Profiles",
    page: "20",
    image: "assets/products/inlay-6mm.jpg?v=4",
    profileShape: "inlay",
    summary: "Slim 6 mm push-fit decorative metal inlay strip for doors, wall panels, and wardrobes.",
    variants: [
      { sno: "209", spec: "Glossy", image: "assets/products/finishes/inlay-6-glossy.jpg?v=4" },
      { sno: "210", spec: "Golden Glossy", image: "assets/products/finishes/inlay-6-golden-glossy.jpg?v=4" },
      { sno: "211", spec: "Rose Gold", image: "assets/products/finishes/inlay-6-rose-gold.jpg?v=4" },
      { sno: "212", spec: "Black", image: "assets/products/finishes/inlay-6-black.jpg?v=4" },
      { sno: "213", spec: "SS Brush", image: "assets/products/finishes/inlay-6-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "inlay-8mm",
    name: "Decorative Inlay 8 mm",
    category: "profiles",
    section: "Profiles",
    page: "20",
    image: "assets/products/inlay-8mm.jpg?v=4",
    profileShape: "inlay",
    summary: "8 mm architectural metallic inlay strip adding crisp accent lines across modern interiors.",
    variants: [
      { sno: "214", spec: "Glossy", image: "assets/products/finishes/inlay-8-glossy.jpg?v=4" },
      { sno: "215", spec: "Golden Glossy", image: "assets/products/finishes/inlay-8-golden-glossy.jpg?v=4" },
      { sno: "216", spec: "Rose Gold", image: "assets/products/finishes/inlay-8-rose-gold.jpg?v=4" },
      { sno: "217", spec: "Black", image: "assets/products/finishes/inlay-8-black.jpg?v=4" },
      { sno: "218", spec: "SS Brush", image: "assets/products/finishes/inlay-8-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "inlay-12mm",
    name: "Decorative Inlay 12 mm",
    category: "profiles",
    section: "Profiles",
    page: "20",
    image: "assets/products/inlay-12mm.jpg?v=4",
    profileShape: "inlay",
    summary: "12 mm metallic T-inlay accent strip suited for feature walls, shutters, and cabinetry.",
    variants: [
      { sno: "219", spec: "Glossy", image: "assets/products/finishes/inlay-12-glossy.jpg?v=4" },
      { sno: "220", spec: "Golden Glossy", image: "assets/products/finishes/inlay-12-golden-glossy.jpg?v=4" },
      { sno: "221", spec: "Rose Gold", image: "assets/products/finishes/inlay-12-rose-gold.jpg?v=4" },
      { sno: "222", spec: "Black", image: "assets/products/finishes/inlay-12-black.jpg?v=4" },
      { sno: "223", spec: "SS Brush", image: "assets/products/finishes/inlay-12-ss-brush.jpg?v=4" }
    ]
  },
  {
    id: "inlay-22mm",
    name: "Decorative Inlay 22 mm",
    category: "profiles",
    section: "Profiles",
    page: "21",
    image: "assets/products/inlay-22mm.jpg?v=4",
    profileShape: "inlay",
    summary: "Wide 22 mm metallic accent inlay strip crafted for bold architectural paneling.",
    variants: [
      { sno: "224", spec: "Glossy", image: "assets/products/finishes/inlay-22-glossy.jpg?v=4" },
      { sno: "225", spec: "Golden Glossy", image: "assets/products/finishes/inlay-22-golden-glossy.jpg?v=4" },
      { sno: "226", spec: "Rose Gold", image: "assets/products/finishes/inlay-22-rose-gold.jpg?v=4" }
    ]
  },
  {
    id: "sink-profile",
    name: "Sink Profile",
    category: "profiles",
    section: "Profiles",
    page: "21",
    image: "assets/products/sink-profile.jpg?v=4",
    profileShape: "sink",
    summary: "Moisture-resistant anodized matt aluminium edging profile protecting sink cabinet fronts.",
    variants: [{ sno: "227", spec: "Anodized Matt", image: "assets/products/finishes/sink-anodized-matt.jpg?v=4" }]
  },
  {
    id: "sink-profile-bracket",
    name: "Sink Profile Bracket",
    category: "profiles",
    section: "Profiles",
    page: "21",
    image: "assets/products/sink-profile-bracket.jpg",
    summary: "Dedicated fixing bracket kit for fast, secure mounting of kitchen sink profiles.",
    variants: [{ sno: "228", spec: "Standard" }]
  },
  {
    id: "l-connector",
    name: "L Connector",
    category: "profiles",
    section: "Profiles",
    page: "21",
    image: "assets/products/l-connector.jpg",
    summary: "Precision right-angle metal bracket ensuring rigid corners on aluminium shutter frames.",
    variants: [{ sno: "229", spec: "Standard" }]
  },
  {
    id: "j-c-gola-connector",
    name: "J & C Gola Connector",
    category: "profiles",
    section: "Profiles",
    page: "21",
    image: "assets/products/j-c-gola-connector.jpg",
    summary: "Corner joining bracket built to align J Gola and C Gola channel runs cleanly.",
    variants: [{ sno: "230", spec: "Standard" }]
  },

  // ---------- Extended Wellkin German Architectural Collection (S. No. 231+) ----------
  // Drawer Systems: Telescopic Channels, Glass Box Drawers & Organisers
  {
    id: "telescopic-channel-35kg",
    name: "Telescopic Channel (35 kg)",
    category: "drawers",
    section: "Drawer Systems",
    page: "EXT",
    image: "assets/products/telescopic-channel-35kg.jpg",
    summary: "Full-extension ball-bearing telescopic drawer slide rated for 35 kg daily load.",
    variants: [
      { sno: "231", spec: "8\" (15 Sets/Box)" },
      { sno: "232", spec: "10\" (15 Sets/Box)" },
      { sno: "233", spec: "12\" (15 Sets/Box)" },
      { sno: "234", spec: "14\" (15 Sets/Box)" },
      { sno: "235", spec: "16\" (15 Sets/Box)" },
      { sno: "236", spec: "18\" (15 Sets/Box)" },
      { sno: "237", spec: "20\" (15 Sets/Box)" }
    ]
  },
  {
    id: "soft-close-telescopic-45kg",
    name: "Soft-Close Telescopic Channel (45 kg)",
    category: "drawers",
    section: "Drawer Systems",
    page: "EXT",
    image: "assets/products/soft-close-telescopic-45kg.jpg",
    summary: "Heavy-duty dampened soft-close ball-bearing channel built for 45 kg modular drawers.",
    variants: [
      { sno: "238", spec: "10\" (10 Sets/Box)" },
      { sno: "239", spec: "12\" (10 Sets/Box)" },
      { sno: "240", spec: "14\" (10 Sets/Box)" },
      { sno: "241", spec: "16\" (10 Sets/Box)" },
      { sno: "242", spec: "18\" (10 Sets/Box)" },
      { sno: "243", spec: "20\" (10 Sets/Box)" }
    ]
  },
  {
    id: "ss-telescopic-35kg",
    name: "Stainless Steel Telescopic Channel (35 kg)",
    category: "drawers",
    section: "Drawer Systems",
    page: "EXT",
    image: "assets/products/ss-telescopic-35kg.jpg",
    summary: "Corrosion-resistant stainless steel telescopic drawer runner ideal for wet kitchen zones.",
    variants: [
      { sno: "244", spec: "10\" (10 Sets/Box)" },
      { sno: "245", spec: "12\" (10 Sets/Box)" },
      { sno: "246", spec: "14\" (10 Sets/Box)" },
      { sno: "247", spec: "16\" (10 Sets/Box)" },
      { sno: "248", spec: "18\" (10 Sets/Box)" },
      { sno: "249", spec: "20\" (10 Sets/Box)" }
    ]
  },
  {
    id: "heavy-duty-slide-80kg",
    name: "Heavy-Duty Telescopic Slide (80 kg)",
    category: "drawers",
    section: "Drawer Systems",
    page: "EXT",
    image: "assets/products/heavy-duty-slide-80kg.jpg",
    summary: "Reinforced extra-heavy drawer slide engineered for deep crockery and utility drawers up to 80 kg.",
    variants: [
      { sno: "250", spec: "20\" (6 Sets/Box)" },
      { sno: "251", spec: "22\" (6 Sets/Box)" },
      { sno: "252", spec: "24\" (6 Sets/Box)" }
    ]
  },
  {
    id: "glass-slim-box-drawer",
    name: "Glass Side Slim Box Drawer (500 mm)",
    category: "drawers",
    section: "Drawer Systems",
    page: "EXT",
    image: "assets/products/glass-slim-box-drawer.jpg",
    summary: "Anthracite double-wall slim drawer box accented with tempered side glass panels for full visibility.",
    variants: [
      { sno: "253", spec: "500 × 84 mm — Anthracite" },
      { sno: "254", spec: "500 × 135 mm — Anthracite" },
      { sno: "255", spec: "500 × 199 mm — Anthracite" }
    ]
  },
  {
    id: "drawer-front-connector",
    name: "Internal Drawer Front Connectors & Gallery",
    category: "drawers",
    section: "Drawer Systems",
    page: "EXT",
    image: "assets/products/drawer-front-connector.jpg",
    summary: "Matching front-panel connector brackets and add-on gallery rails for inner drawers and grain trolleys.",
    variants: [
      { sno: "256", spec: "84 mm Glass Front Connector — Anthracite" },
      { sno: "257", spec: "500 mm Add-On Gallery Rail — Anthracite" },
      { sno: "258", spec: "Under-Mount Slide Connector (10 Pcs/Box)" }
    ]
  },
  {
    id: "ss-thali-bowl-partition",
    name: "Stainless Steel Thali & Bowl Partitions",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "EXT",
    image: "assets/products/ss-thali-bowl-partition.jpg",
    summary: "Modular stainless steel drawer dividers holding stacked thalis, bowls, and dinnerware securely.",
    variants: [
      { sno: "259", spec: "Thali Partition SS (5 Pcs/Box)" },
      { sno: "260", spec: "Bowl Partition SS (10 Pcs/Box)" }
    ]
  },
  {
    id: "pvc-plate-bowl-holders",
    name: "PVC Plate & Bowl Organizer Holders",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "EXT",
    image: "assets/products/pvc-plate-bowl-holders.jpg",
    summary: "Easy-clean molded drawer organizers keeping everyday plates and bowls upright inside deep drawers.",
    variants: [
      { sno: "261", spec: "PVC Plate Holder (350 mm)" },
      { sno: "262", spec: "PVC Bowl Holder (350 mm)" },
      { sno: "263", spec: "Adjustable Plate Holder (300–400 mm)" }
    ]
  },
  {
    id: "wooden-spice-plate-rack",
    name: "Wooden Spice & Plate Drawer Organisers",
    category: "kitchen",
    section: "Kitchen Accessories",
    page: "EXT",
    image: "assets/products/wooden-spice-plate-rack.jpg",
    summary: "Warm solid-tone wooden modular drawer inserts tailored for 600 mm spice and dinner-plate storage.",
    variants: [
      { sno: "264", spec: "Wooden Spice Rack (600 mm)" },
      { sno: "265", spec: "Wooden Plate Holder (600 mm)" },
      { sno: "266", spec: "Wooden Adjustable Holder (600 mm)" }
    ]
  },
  {
    id: "double-waste-bin",
    name: "Double Compartment Waste Bin",
    category: "hardware",
    section: "Kitchen Accessories",
    page: "EXT",
    image: "assets/products/double-waste-bin.jpg",
    summary: "Dual-bucket pull-out waste separator designed for dry and wet kitchen segregation.",
    variants: [
      { sno: "267", spec: "7 L + 7 L (1 Set/Box)" },
      { sno: "268", spec: "Auto Lid Single 9 L" }
    ]
  },

  // Hinges & Gas Lift Systems
  {
    id: "3d-hinge-matte-black",
    name: "3D Soft-Close Hinge — Matte Black",
    category: "hinges",
    section: "Furniture Fittings",
    page: "EXT",
    image: "assets/products/3d-hinge-matte-black.jpg",
    summary: "5-hole soft-close concealed hinge finished in deep matte black for dark cabinetry.",
    variants: [
      { sno: "269", spec: "0 Crank — Matte Black" },
      { sno: "270", spec: "8 Crank — Matte Black" },
      { sno: "271", spec: "15 Crank — Matte Black" }
    ]
  },
  {
    id: "thick-door-hinge-32mm",
    name: "32 mm Thick-Door Soft-Close Hinge",
    category: "hinges",
    section: "Furniture Fittings",
    page: "EXT",
    image: "assets/products/thick-door-hinge-32mm.jpg",
    summary: "Extended-cup hydraulic hinge engineered for heavy 22–32 mm thick shutter panels.",
    variants: [
      { sno: "272", spec: "0 Crank (50 Sets/Ctn)" },
      { sno: "273", spec: "8 Crank (50 Sets/Ctn)" },
      { sno: "274", spec: "15 Crank (50 Sets/Ctn)" }
    ]
  },
  {
    id: "blind-corner-90-hinge",
    name: "90° Blind Corner Soft-Close Hinge",
    category: "hinges",
    section: "Furniture Fittings",
    page: "EXT",
    image: "assets/products/blind-corner-90-hinge.jpg",
    summary: "Specialized concealed hydraulic hinge for tight blind-corner cabinet door junctions.",
    variants: [{ sno: "275", spec: "90° Soft Close (50 Sets/Ctn)" }]
  },
  {
    id: "gas-spring-force-series",
    name: "Gas Spring Lift-Up Force Series",
    category: "hinges",
    section: "Furniture Fittings",
    page: "EXT",
    image: "assets/products/gas-spring-force-series.jpg",
    summary: "Precision hydraulic cabinet gas struts available across four calibrated lifting forces.",
    variants: [
      { sno: "276", spec: "50 N (2 Pcs/Box)" },
      { sno: "277", spec: "80 N (2 Pcs/Box)" },
      { sno: "278", spec: "100 N (2 Pcs/Box)" },
      { sno: "279", spec: "120 N (2 Pcs/Box)" }
    ]
  },
  {
    id: "bifold-electric-lift",
    name: "Bi-Fold Lift-Up System (Motorized)",
    category: "hinges",
    section: "Furniture Fittings",
    page: "EXT",
    image: "assets/products/bifold-electric-lift.jpg",
    summary: "Touch-controlled motorized bi-fold overhead lift mechanism for modern handle-less wall units.",
    variants: [{ sno: "280", spec: "Motorized Kit" }]
  },
  {
    id: "hydraulic-bed-fitting-150kg",
    name: "Hydraulic Bed Fitting with Gas Pump (150 kg)",
    category: "hardware",
    section: "Furniture Fittings",
    page: "EXT",
    image: "assets/products/hydraulic-bed-fitting-150kg.jpg",
    summary: "Heavy-gauge gas-assisted storage bed lifting mechanism tested for 150 kg per set.",
    variants: [{ sno: "281", spec: "1500 mm / 4 mm (150 kg/Set)" }]
  },
  {
    id: "double-sliding-soft-open-close",
    name: "Double Door Soft-Open & Soft-Close Sliding",
    category: "hinges",
    section: "Sliding Systems",
    page: "EXT",
    image: "assets/products/double-sliding-soft-open-close.jpg",
    summary: "Inset dual-panel wardrobe sliding system combining silent soft-open and soft-close damping.",
    variants: [
      { sno: "282", spec: "Inset Kit (15 Sets/Box)" },
      { sno: "283", spec: "3-Part Double Track w/ Cover — 8 ft" },
      { sno: "284", spec: "3-Part Double Track w/ Cover — 10 ft" }
    ]
  },

  // Extended Wardrobe Accessories
  {
    id: "wardrobe-glass-basket",
    name: "Wardrobe Glass Basket (Soft Close)",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "EXT",
    image: "assets/products/wardrobe-glass-basket.jpg",
    summary: "Full-extension soft-close wardrobe pull-out basket framed with crisp tempered glass sides.",
    variants: [
      { sno: "285", spec: "600 mm (Soft Close)" },
      { sno: "286", spec: "900 mm (Soft Close)" }
    ]
  },
  {
    id: "top-mount-hanger-tie-pullout",
    name: "Top-Mounted Hanger, Tie & Belt Pull-Outs",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "EXT",
    image: "assets/products/top-mount-hanger-tie-pullout.jpg",
    summary: "Space-saving ceiling-mounted pull-out rails for coats, ties, belts, and folded sarees.",
    variants: [
      { sno: "287", spec: "Hanger Pull-Out (115 × 455 mm)" },
      { sno: "288", spec: "Tie & Belt Pull-Out (Soft Close)" },
      { sno: "289", spec: "Double Saree & Trouser (630 × 455 mm)" }
    ]
  },
  {
    id: "leatherette-jewellery-box",
    name: "Leatherette Jewellery Box & Adjustable Tray",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "EXT",
    image: "assets/products/leatherette-jewellery-box.jpg",
    summary: "Soft-lined divided wardrobe organizer trays protecting watches, eyewear, and fine accessories.",
    variants: [
      { sno: "290", spec: "Leatherette Box — 600 mm" },
      { sno: "291", spec: "Leatherette Box — 900 mm" },
      { sno: "292", spec: "Adjustable Organiser Tray (600–900 mm)" }
    ]
  },
  {
    id: "wardrobe-pulldown-pro",
    name: "Wardrobe Pull-Down Rail (Heavy Soft Close)",
    category: "wardrobe",
    section: "Wardrobe Accessories",
    page: "EXT",
    image: "assets/products/wardrobe-pulldown-pro.jpg",
    summary: "Telescopic upper-wardrobe pull-down clothes lift bringing high rails effortlessly within reach.",
    variants: [
      { sno: "293", spec: "W 764–1064 × D 200 × H 720 mm" },
      { sno: "294", spec: "W 830–1150 × D 140 × H 820 mm" }
    ]
  },

  // Extended Aluminium Profiles & Handles
  {
    id: "f-profile-handle",
    name: "F Profile Handle",
    category: "profiles",
    section: "Profiles",
    page: "EXT",
    image: "assets/products/f-profile-handle.jpg?v=4",
    profileShape: "g-profile",
    summary: "Minimalist F-section edge handle profile machined for flush shutter edges.",
    variants: [
      { sno: "295", spec: "Rose Gold", image: "assets/products/finishes/f-handle-rose-gold.jpg?v=4" },
      { sno: "296", spec: "Black", image: "assets/products/finishes/f-handle-black.jpg?v=4" },
      { sno: "297", spec: "Brush Gold", image: "assets/products/finishes/f-handle-brush-gold.jpg?v=4" }
    ]
  },
  {
    id: "g-profile-40mm-heavy",
    name: "G Profile 40 mm Heavy & End Caps",
    category: "profiles",
    section: "Profiles",
    page: "EXT",
    image: "assets/products/g-profile-40mm-heavy.jpg?v=4",
    profileShape: "g-profile",
    summary: "Deep-grip 40 mm heavy-gauge G profile handle series paired with matching finished end caps.",
    variants: [
      { sno: "298", spec: "40 mm Heavy — Rose Gold", image: "assets/products/finishes/g-40mm-heavy-rose-gold.jpg?v=4" },
      { sno: "299", spec: "40 mm Heavy — Black", image: "assets/products/finishes/g-40mm-heavy-black.jpg?v=4" },
      { sno: "300", spec: "40 mm Heavy — Brush Gold", image: "assets/products/finishes/g-40mm-heavy-brush-gold.jpg?v=4" },
      { sno: "301", spec: "G Profile End Caps — Rose Gold / Black", image: "assets/products/finishes/g-40mm-end-caps.jpg?v=4" }
    ]
  },
  {
    id: "full-height-handle-glass",
    name: "Full-Height Handle Profile (Glass Door)",
    category: "profiles",
    section: "Profiles",
    page: "EXT",
    image: "assets/products/full-height-handle-glass.jpg?v=4",
    profileShape: "handle-45",
    summary: "Floor-to-ceiling 3000 mm integrated vertical pull profile designed for tall glass wardrobe shutters.",
    variants: [
      { sno: "302", spec: "Left — Rose Gold (3000 mm)", image: "assets/products/finishes/full-height-glass-left-rose-gold.jpg?v=4" },
      { sno: "303", spec: "Right — Rose Gold (3000 mm)", image: "assets/products/finishes/full-height-glass-right-rose-gold.jpg?v=4" },
      { sno: "304", spec: "Left — Black (3000 mm)", image: "assets/products/finishes/full-height-glass-left-black.jpg?v=4" },
      { sno: "305", spec: "Right — Black (3000 mm)", image: "assets/products/finishes/full-height-glass-right-black.jpg?v=4" },
      { sno: "306", spec: "Left — Brush Gold (3000 mm)", image: "assets/products/finishes/full-height-glass-left-brush-gold.jpg?v=4" },
      { sno: "307", spec: "Right — Brush Gold (3000 mm)", image: "assets/products/finishes/full-height-glass-right-brush-gold.jpg?v=4" }
    ]
  },
  {
    id: "full-height-handle-wooden",
    name: "Full-Height Handle Profile (Wooden Door)",
    category: "profiles",
    section: "Profiles",
    page: "EXT",
    image: "assets/products/full-height-handle-wooden.jpg?v=4",
    profileShape: "handle-22",
    summary: "Tall 2700 mm vertical edge handle extruded for full-height laminated and veneer wardrobe shutters.",
    variants: [
      { sno: "308", spec: "Left — Rose Gold (2700 mm)", image: "assets/products/finishes/full-height-wood-left-rose-gold.jpg?v=4" },
      { sno: "309", spec: "Right — Rose Gold (2700 mm)", image: "assets/products/finishes/full-height-wood-right-rose-gold.jpg?v=4" },
      { sno: "310", spec: "Left — Black (2700 mm)", image: "assets/products/finishes/full-height-wood-left-black.jpg?v=4" },
      { sno: "311", spec: "Right — Black (2700 mm)", image: "assets/products/finishes/full-height-wood-right-black.jpg?v=4" },
      { sno: "312", spec: "Left — Brush Gold (2700 mm)", image: "assets/products/finishes/full-height-wood-left-brush-gold.jpg?v=4" },
      { sno: "313", spec: "Right — Brush Gold (2700 mm)", image: "assets/products/finishes/full-height-wood-right-brush-gold.jpg?v=4" }
    ]
  },
  {
    id: "led-profile-wardrobe-pipe",
    name: "LED Strip Profile & Wardrobe Pipe Series",
    category: "profiles",
    section: "Profiles",
    page: "EXT",
    image: "assets/products/led-profile-wardrobe-pipe.jpg?v=4",
    profileShape: "inlay",
    summary: "Architectural recessed aluminium LED lighting channels and 3 m wardrobe hanging pipes with brackets.",
    variants: [
      { sno: "314", spec: "LED Profile 2 m — Anodized Matt", image: "assets/products/finishes/led-anodized-matt.jpg?v=4" },
      { sno: "315", spec: "LED Profile 2 m — Black", image: "assets/products/finishes/led-black.jpg?v=4" },
      { sno: "316", spec: "Wardrobe Pipe 3 m — Black", image: "assets/products/finishes/wardrobe-pipe-black.jpg?v=4" },
      { sno: "317", spec: "Wardrobe Pipe 3 m — Brush Gold", image: "assets/products/finishes/wardrobe-pipe-brush-gold.jpg?v=4" },
      { sno: "318", spec: "Fish Connector (45 / 50 mm Frame)", image: "assets/products/finishes/fish-connector-45-50.jpg?v=4" }
    ]
  },

  // Architectural Door Closers, Magnets & Utilities
  {
    id: "hydraulic-door-closers",
    name: "Hydraulic Door Closers (Surface & Concealed)",
    category: "hardware",
    section: "Door Hardware",
    page: "EXT",
    image: "assets/products/hydraulic-door-closers.jpg",
    summary: "Engineered hydraulic door closers delivering smooth, controlled latching across residential and office doors.",
    variants: [
      { sno: "319", spec: "Streamlined Surface Closer — up to 65 kg" },
      { sno: "320", spec: "Pelmet Arm Closer — up to 80 kg" },
      { sno: "321", spec: "Concealed Closer Regular — up to 80 kg" },
      { sno: "322", spec: "Concealed Closer Slim — up to 60 kg" }
    ]
  },
  {
    id: "door-magnets",
    name: "Architectural Door Magnets",
    category: "hardware",
    section: "Door Hardware",
    page: "EXT",
    image: "assets/products/door-magnets.jpg",
    summary: "Heavy-holding magnetic door catches supplied in coordinated metallic finishes (100 Pcs/Box).",
    variants: [
      { sno: "323", spec: "Type 01 — Silver" },
      { sno: "324", spec: "Type 01 — Black" },
      { sno: "325", spec: "Type 02 — Silver" },
      { sno: "326", spec: "Type 02 — Brush Gold" }
    ]
  },
  {
    id: "door-utilities-brass",
    name: "Door Stopper, Viewer & Silencer Fittings",
    category: "hardware",
    section: "Door Hardware",
    page: "EXT",
    image: "assets/products/door-utilities-brass.jpg",
    summary: "Essential architectural finishing fittings complementing doors, wardrobes, and interior joinery.",
    variants: [
      { sno: "327", spec: "Solid Brass Door Stopper" },
      { sno: "328", spec: "Wide-Angle Door Eye Viewer" },
      { sno: "329", spec: "Door Back Silencer" },
      { sno: "330", spec: "L-Type Metal Shelf Pin" }
    ]
  }
];
