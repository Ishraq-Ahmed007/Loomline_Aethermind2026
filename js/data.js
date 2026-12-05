/* Loomline sample data — all static, fictional companies, one order used on every screen. */
window.SP_DATA = {
  exporter: { name: "Nodi Apparels Ltd.", city: "Gazipur", user: "Farhana Akter", role: "Compliance manager", initials: "FA" },
  order: {
    po: "PO-2026-0412",
    style: "Everyday crew-neck T-shirt",
    styleCode: "TS-CN-0412",
    composition: "100% cotton (organic)",
    qty: 12000,
    buyer: "Hanse Basics GmbH",
    country: "Germany",
    market: "EU",
    ship: "15 Feb 2027",
    colour: "Indigo blue, shade IB-204",
    fabric: "Single jersey knit, 180 gsm",
    batch: "DL-2611-07",
    created: "18 Nov 2026"
  },
  suppliers: [
    { id: "meghna", name: "Meghna Spinning Mills Ltd.", role: "Spinning", roleBn: "স্পিনিং", city: "Narayanganj", docs: [2, 2], last: "2 h ago", state: "ok" },
    { id: "padma", name: "Padma Knit Fabrics", role: "Knitting", roleBn: "নিটিং", city: "Gazipur", docs: [3, 3], last: "Yesterday", state: "ok" },
    { id: "rangdhanu", name: "Rangdhanu Dyeing & Finishing Ltd.", role: "Dyeing", roleBn: "ডাইং", city: "Ashulia, Savar", docs: [3, 4], last: "12 min ago", state: "warn" },
    { id: "shapla", name: "Shapla Trims & Accessories", role: "Trims", roleBn: "ট্রিমস", city: "Tongi", docs: [0, 2], last: "Not opened", state: "mute" }
  ],
  documents: [
    { name: "Yarn certificate (GOTS transaction certificate)", sup: "Meghna Spinning Mills", lang: "EN", pages: 2, status: "Verified" },
    { name: "Yarn invoice", sup: "Meghna Spinning Mills", lang: "EN", pages: 1, status: "Verified" },
    { name: "Fabric lab test report", sup: "Padma Knit Fabrics", lang: "EN", pages: 4, status: "Verified" },
    { name: "Knitting invoice", sup: "Padma Knit Fabrics", lang: "EN", pages: 1, status: "Verified" },
    { name: "Delivery challan and certificate", sup: "Rangdhanu Dyeing & Finishing", lang: "বাংলা", pages: 2, status: "Needs review", go: "e4" },
    { name: "Chemical inventory (dye house)", sup: "Rangdhanu Dyeing & Finishing", lang: "EN", pages: 3, status: "Needs review", go: "e6" },
    { name: "OEKO-TEX certificate (dye house)", sup: "Rangdhanu Dyeing & Finishing", lang: "EN", pages: 1, status: "Uploaded" },
    { name: "Care label photo", sup: "Nodi Apparels (in-house)", lang: "EN", pages: 1, status: "Extracting", go: "e7" },
    { name: "Trims declaration", sup: "Shapla Trims & Accessories", lang: "—", pages: 0, status: "Requested" },
    { name: "Trims invoice", sup: "Shapla Trims & Accessories", lang: "—", pages: 0, status: "Requested" }
  ],
  orders: [
    { po: "PO-2026-0412", style: "Crew-neck T-shirt", buyer: "Germany", ship: "15 Feb 2027", resp: [3, 4], live: true },
    { po: "PO-2026-0405", style: "Denim trucker jacket", buyer: "Sweden", ship: "20 Feb 2027", resp: [4, 4], score: 88, status: "In review" },
    { po: "PO-2026-0421", style: "Fleece hoodie", buyer: "France", ship: "10 Mar 2027", resp: [2, 5], score: 41, status: "Collecting documents" },
    { po: "PO-2026-0398", style: "Piqué polo shirt", buyer: "Netherlands", ship: "28 Jan 2027", resp: [4, 4], score: 100, status: "Published" },
    { po: "PO-2026-0377", style: "Rib tank top", buyer: "Germany", ship: "18 Dec 2026", resp: [3, 3], score: 100, status: "Ready" },
    { po: "PO-2026-0433", style: "Kids' pyjama set", buyer: "Denmark", ship: "2 Apr 2027", resp: [0, 3], score: 0, status: "Draft" }
  ],
  /* E4 extracted fields from the Bangla challan */
  fields: [
    { id: "sup", label: "Supplier name", value: "Rangdhanu Dyeing & Finishing Ltd.", conf: "high", page: 1, src: "রংধনু ডাইং অ্যান্ড ফিনিশিং লিমিটেড" },
    { id: "fibre", label: "Fibre composition", value: "100% cotton (organic)", conf: "high", page: 1, src: "১০০% তুলা (জৈব)" },
    { id: "cert", label: "Certificate no.", value: "GOTS-BD-08841", conf: "medium", page: 1, src: "GOTS-BD-08841", why: "Two characters partly covered by the stamp" },
    { id: "colour", label: "Colour / shade", value: "Indigo blue, IB-204", conf: "high", page: 1, src: "ইন্ডিগো ব্লু, শেড IB-204" },
    { id: "batch", label: "Batch / challan no.", value: "DL-2611-07", conf: "medium", page: 1, src: "DL-2611-07", why: "Could be DL-2611-01; handwritten digit" },
    { id: "qty", label: "Quantity delivered", value: "4,850 kg", conf: "high", page: 2, src: "৪,৮৫০ কেজি" },
    { id: "exp", label: "Certificate expiry date", value: "14 Mar 2027", conf: "low", page: 2, src: "১৪/০৩/২০২৭", why: "Handwritten and smudged; please check against the certificate" }
  ],
  chemicals: [
    { name: "Reactive Blue 19", cas: "2580-78-1", sup: "Rangdhanu (dye store)", qty: "312 kg", res: "pass" },
    { name: "Sodium carbonate (soda ash)", cas: "497-19-8", sup: "Local trader, Narayanganj", qty: "1,900 kg", res: "pass" },
    { name: "Sodium chloride (salt)", cas: "7647-14-5", sup: "Local trader, Narayanganj", qty: "6,400 kg", res: "pass" },
    { name: "Wetting agent WA-220 (nonylphenol ethoxylate)", cas: "9016-45-9", sup: "Imported, agent in Dhaka", qty: "85 kg", res: "flag" },
    { name: "Acetic acid", cas: "64-19-7", sup: "Local trader, Dhaka", qty: "140 kg", res: "pass" },
    { name: "Hydrogen peroxide 50%", cas: "7722-84-1", sup: "Local trader, Dhaka", qty: "520 kg", res: "pass" },
    { name: "Sodium hydroxide (caustic soda)", cas: "1310-73-2", sup: "Local trader, Dhaka", qty: "610 kg", res: "pass" },
    { name: "Reactive Yellow 145", cas: "93050-80-7", sup: "Rangdhanu (dye store)", qty: "48 kg", res: "pass" }
  ],
  /* E5 checks; gap ones carry points that lift readiness from 72 to 100 */
  checks: [
    { g: "Identity", items: [
      { id: "c1", t: "Unique product ID assigned to style and batch", r: "TS-CN-0412 · batch DL-2611-07", res: "pass", doc: "Order PO-2026-0412" },
      { id: "c2", t: "Brand, style and quantity match the purchase order", r: "12,000 pcs for Hanse Basics GmbH", res: "pass", doc: "Purchase order" }
    ]},
    { g: "Materials", items: [
      { id: "c3", t: "Fibre percentages add up to 100%", r: "Cotton 100% on certificate, lab report and challan", res: "pass", doc: "Fabric lab test report" },
      { id: "g5", t: "Care label matches the lab report", r: "Label says 95% cotton 5% elastane; lab report says 100% cotton", res: "warn", pts: 4, fix: "e7", fixLabel: "Open label check", doc: "Care label photo" }
    ]},
    { g: "Supply chain", items: [
      { id: "c4", t: "Spinning, knitting, dyeing and sewing sites named", r: "4 of 4 production stages have a site and city", res: "pass", doc: "Supplier profiles" },
      { id: "g3", t: "Supplier name differs between invoice and certificate", r: "“Rongdhonu Dyeing and Finishing” on invoice vs “Rangdhanu Dyeing & Finishing Ltd.” on certificate", res: "warn", pts: 3, note: true, doc: "Dyeing invoice" }
    ]},
    { g: "Compliance", items: [
      { id: "g1", t: "Dyeing certificate expires before ship date", r: "OEKO-TEX certificate valid to 31 Jan 2027; ship date 15 Feb 2027", res: "fail", pts: 8, req: true, doc: "OEKO-TEX certificate (dye house)" },
      { id: "g2", t: "No restricted substances in the dyer’s chemical inventory", r: "Nonylphenol ethoxylate (CAS 9016-45-9) found in wetting agent WA-220", res: "fail", pts: 8, fix: "e6", fixLabel: "Open chemical check", doc: "Chemical inventory" },
      { id: "g4", t: "All extracted fields confirmed by a person", r: "Some fields on the Bangla challan are not confirmed yet", res: "warn", pts: 5, fix: "e4", fixLabel: "Review fields", doc: "Delivery challan and certificate" }
    ]},
    { g: "Environment", items: [
      { id: "c5", t: "Carbon and water estimate attached", r: "Ranges per garment from factory utility bills", res: "pass", doc: "Footprint estimate" }
    ]},
    { g: "Circularity", items: [
      { id: "c6", t: "End-of-life and recycling guidance present", r: "Mono-material cotton, suitable for mechanical recycling", res: "pass", doc: "Passport draft" },
      { id: "c7", t: "Offcut fibre data available for a waste lot", r: "Fibre, colour and weight carried from the passport", res: "pass", doc: "Cutting report" }
    ]}
  ],
  lots: [
    { id: "L-0981", fibre: "100% cotton", colour: "Navy", hex: "#1f2a55", kg: 2300, city: "Gazipur", price: 92, verified: true, src: "Single jersey knit offcuts" },
    { id: "L-0977", fibre: "95% cotton 5% elastane", colour: "Heather grey", hex: "#9a9ca3", kg: 860, city: "Narayanganj", price: 64, verified: true, src: "Rib knit offcuts" },
    { id: "L-0972", fibre: "100% polyester", colour: "Black", hex: "#22232a", kg: 1450, city: "Chattogram", price: 41, verified: false, src: "Mesh and lining cuttings" },
    { id: "L-0969", fibre: "100% cotton", colour: "Optic white", hex: "#f1f0ea", kg: 3100, city: "Ashulia", price: 98, verified: true, src: "Piqué knit offcuts" },
    { id: "L-0961", fibre: "65% polyester 35% cotton", colour: "Khaki", hex: "#b59f74", kg: 1200, city: "Gazipur", price: 48, verified: false, src: "Twill woven cuttings" },
    { id: "L-0955", fibre: "98% cotton 2% elastane", colour: "Indigo denim", hex: "#2e3f6e", kg: 1780, city: "Narayanganj", price: 71, verified: true, src: "Denim cutting waste" },
    { id: "L-0950", fibre: "100% viscose", colour: "Terracotta", hex: "#b5543a", kg: 540, city: "Chattogram", price: 55, verified: true, src: "Woven viscose cuttings" },
    { id: "L-0942", fibre: "100% cotton", colour: "Mixed light", hex: "#d9cfc0", kg: 4200, city: "Ashulia", price: 77, verified: true, src: "Mixed jersey offcuts" }
  ]
};
