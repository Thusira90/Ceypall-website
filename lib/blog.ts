export interface BlogPost {
  slug: string;
  title: string;
  // Optional shorter title for the <title> tag / SERP. When omitted, the
  // full `title` (the on-page H1 headline) is used. Set this for posts
  // whose headline runs long enough to truncate in search results.
  seoTitle?: string;
  date: string;
  lastUpdated?: string;
  description: string;
  content: string;
  // Optional FAQ pairs. When present, the post page emits FAQPage JSON-LD
  // from these. The visible Q&A still lives in `content` so it renders with
  // the rest of the body — this array exists purely to power the structured
  // data, mirroring the FAQ schema on the site's static pages.
  faqs?: { question: string; answer: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-ispm-15",
    title: "What is ISPM 15 and Why Does It Matter for Sri Lankan Exporters?",
    seoTitle: "What Is ISPM 15? A Guide for Sri Lankan Exporters",
    date: "2026-05-20",
    lastUpdated: "2026-07-01",
    description:
      "If you export from Sri Lanka, you've seen the term ISPM 15. Here's what it actually means — and why your shipment can be rejected at the border without it.",
    content: `
ISPM 15 is the international standard that requires all wooden packaging materials used in cross-border trade — including pallets — to be heat treated and stamped with an IPPC mark. Without it, your shipment can be rejected at the destination port.

If you export goods from Sri Lanka, you've likely come across the term ISPM 15. But what does it actually mean — and why can your shipment be rejected at the border without it?

## What is ISPM 15?

ISPM 15 stands for International Standards for Phytosanitary Measures No. 15. It is a global standard developed by the International Plant Protection Convention (IPPC) that regulates wooden packaging materials used in international trade.

The standard was introduced to prevent the spread of invasive insects and plant diseases — such as the Asian longhorned beetle and pine wood nematode — that can hide inside raw timber and travel undetected across borders.

Countries that have adopted ISPM 15 require that all wooden packaging materials — including pallets, crates, dunnage, and wooden spools — be treated and certified before entry.

## Which Countries Require ISPM 15?

Over 180 countries have adopted ISPM 15, including all of Sri Lanka's major export destinations:

- European Union (all 27 member states)
- United States
- United Kingdom
- Australia and New Zealand
- China, Japan, and South Korea
- Canada
- Middle East (UAE, Saudi Arabia, Qatar)

If your pallet is not ISPM 15 compliant when it arrives in any of these countries, customs authorities can quarantine, treat, or destroy your shipment — at your cost.

## What Does ISPM 15 Treatment Involve?

There are two approved treatment methods under ISPM 15:

### Heat Treatment (HT) — Most Common

The wood is heated in a kiln until the core temperature reaches 56°C for a minimum of 30 continuous minutes. This kills all insects and larvae living inside the timber.

Heat treatment is the most widely accepted method globally and the treatment method used by CeyPall.

### Methyl Bromide Fumigation (MB)

A chemical gas treatment that was once widely used but is now being phased out globally due to its environmental impact. Many countries, including the EU, no longer accept MB-treated pallets.

## What is the IPPC Stamp?

After treatment, every ISPM 15-compliant pallet must carry the official IPPC mark — a stamp burned or branded directly into the wood.

The stamp contains:
- The IPPC wheat symbol
- The country code (LK for Sri Lanka)
- The producer/treatment provider code
- The treatment method (HT for heat treatment)

Without this stamp, even a treated pallet is considered non-compliant.

## Who Can Certify ISPM 15 Pallets in Sri Lanka?

In Sri Lanka, ISPM 15 heat treatment providers must be registered with the National Plant Quarantine Service (NPQS) under the Department of Agriculture.

CeyPall (Pvt) Ltd is an IPPC-registered, NPQS-certified pallet manufacturer based in Kochchikade. We supply ISPM 15-compliant, heat-treated, IPPC-stamped pallets with a treatment certificate included with every order.

For industry-specific ISPM 15 guidance, see our pages on [pallets for tea export](/pallets-for-tea-export), [apparel export pallets](/pallets-for-apparel-export), [coconut export pallets](/pallets-for-coconut-export), [rubber export pallets](/pallets-for-rubber-export), and [spice & cinnamon export pallets](/pallets-for-spice-export).

## Why Does This Matter for Your Business?

Getting ISPM 15 wrong can cost your business in multiple ways:

- Shipment delays at the destination port
- Quarantine fees and re-treatment costs
- Destruction of your goods if the pallet is deemed a biosecurity risk
- Damage to your relationship with the importer or buyer

Using a certified pallet manufacturer from the start is far cheaper than dealing with a rejected shipment halfway around the world.

## Frequently asked questions

### What does ISPM 15 stand for?

ISPM 15 stands for International Standards for Phytosanitary Measures No. 15. It is the global standard, set by the International Plant Protection Convention (IPPC), that regulates wooden packaging such as pallets, crates and dunnage used in international trade.

### What temperature is required for ISPM 15 heat treatment?

The core of the wood must reach 56°C and stay there for at least 30 continuous minutes. This kills insects and larvae living inside the timber.

### Is a heat-treated pallet compliant without the IPPC stamp?

No. Every ISPM 15 pallet must carry the IPPC mark showing the wheat symbol, the country code (LK for Sri Lanka), the producer code and the treatment method (HT). Without the stamp, even a correctly treated pallet is non-compliant.

### Who can certify ISPM 15 pallets in Sri Lanka?

Only heat treatment providers registered with the National Plant Quarantine Service (NPQS) under the Department of Agriculture. CeyPall is NPQS-registered and supplies a treatment certificate with every order.
    `,
    faqs: [
      {
        question: "What does ISPM 15 stand for?",
        answer:
          "ISPM 15 stands for International Standards for Phytosanitary Measures No. 15. It is the global standard, set by the International Plant Protection Convention (IPPC), that regulates wooden packaging such as pallets, crates and dunnage used in international trade.",
      },
      {
        question: "What temperature is required for ISPM 15 heat treatment?",
        answer:
          "The core of the wood must reach 56°C and stay there for at least 30 continuous minutes. This kills insects and larvae living inside the timber.",
      },
      {
        question: "Is a heat-treated pallet compliant without the IPPC stamp?",
        answer:
          "No. Every ISPM 15 pallet must carry the IPPC mark showing the wheat symbol, the country code (LK for Sri Lanka), the producer code and the treatment method (HT). Without the stamp, even a correctly treated pallet is non-compliant.",
      },
      {
        question: "Who can certify ISPM 15 pallets in Sri Lanka?",
        answer:
          "Only heat treatment providers registered with the National Plant Quarantine Service (NPQS) under the Department of Agriculture. CeyPall is NPQS-registered and supplies a treatment certificate with every order.",
      },
    ],
  },
  {
    slug: "why-sri-lankan-exporters-need-ippc-certified-pallets",
    title: "Why Sri Lankan Exporters Need IPPC-Certified Pallets",
    date: "2026-05-20",
    lastUpdated: "2026-07-01",
    description:
      "A rejected shipment at a foreign port is costly and entirely avoidable. Here's why IPPC certification matters for every Sri Lankan exporter.",
    content: `
Sri Lankan exporters need IPPC-certified pallets because every major export destination — the EU, US, UK, Australia, Japan, China and the Middle East — enforces ISPM 15 at customs. Non-compliant wooden pallets will be quarantined, fumigated at your expense, or rejected outright.

Sri Lanka exports billions of dollars worth of goods every year — from tea and apparel to electronics and rubber products. But there's one thing many exporters overlook until it's too late: the pallet carrying their goods must be IPPC-certified.

## What is the IPPC?

The International Plant Protection Convention (IPPC) is an international treaty administered by the United Nations Food and Agriculture Organization (FAO). It sets the global standards for preventing the spread of plant pests and diseases through international trade.

One of its most important standards is ISPM 15, which governs wooden packaging materials — including pallets — used in international shipments. Under ISPM 15, wooden pallets must be treated and stamped with the official IPPC mark before they can legally enter most countries.

## What Does IPPC-Certified Mean for a Pallet?

An IPPC-certified pallet has been treated using an approved method — most commonly heat treatment (56°C core temperature for 30 minutes minimum), stamped with the official IPPC mark, and produced by a registered manufacturer certified by the national plant protection authority. In Sri Lanka, this is the National Plant Quarantine Service (NPQS).

## Why Do Sri Lankan Exporters Specifically Need This?

### Your destination countries require it

The vast majority of Sri Lanka's export destinations — the EU, USA, UK, Australia, Japan, China, Middle East — all require ISPM 15-compliant pallets. Non-compliant pallets are stopped at the border.

### Your freight forwarder may not check

Many freight forwarders focus on documentation and logistics — not on whether your pallet has the right stamp. The responsibility for the pallet falls on you, the exporter.

### Non-compliance is expensive

If your shipment arrives at a foreign port on a non-certified pallet, the consequences can include:

- Re-treatment at the destination — at your expense
- Quarantine and storage fees while the issue is resolved
- Destruction of the pallet if re-treatment is not possible
- Delays that damage your relationship with the buyer

### It protects Sri Lanka's export reputation

Countries monitor biosecurity compliance by origin. Repeated violations from Sri Lankan exporters could lead to tighter scrutiny of all Sri Lankan shipments — affecting the entire industry.

## How to Make Sure Your Pallets Are IPPC-Certified

The simplest way is to source your pallets from a registered IPPC manufacturer in Sri Lanka. When ordering, confirm the manufacturer is NPQS-registered, pallets carry the IPPC stamp, a treatment certificate is provided, and the treatment method is HT (heat treatment) — accepted in all markets including the EU.

## What the IPPC Stamp Looks Like

Every compliant pallet carries a mark that includes the IPPC wheat symbol, LK (the ISO country code for Sri Lanka), a unique producer code registered with NPQS, and HT indicating heat treatment. If any of these elements are missing, the pallet is not compliant — regardless of how it was treated.

## CeyPall: IPPC-Registered Pallet Manufacturer in Sri Lanka

CeyPall (Pvt) Ltd is officially registered with the National Plant Quarantine Service of Sri Lanka as a certified ISPM 15 heat treatment provider. Every pallet we manufacture is heat-treated to 56°C core temperature for 30 minutes, IPPC-stamped with our registered producer code, and supplied with a treatment certificate. Available in standard and custom sizes with island-wide delivery across Sri Lanka.

## Frequently asked questions

### What does IPPC-certified mean for a pallet?

It means the pallet was treated by an approved method (most commonly heat treatment at 56°C core for 30 minutes), stamped with the official IPPC mark, and produced by a manufacturer registered with the national plant protection authority, which in Sri Lanka is the NPQS.

### Does my freight forwarder check whether my pallets are IPPC-certified?

Usually not. Most freight forwarders focus on documents and logistics, not on the pallet stamp. Responsibility for pallet compliance falls on the exporter.

### What happens if my shipment arrives on a non-certified pallet?

It can be re-treated at your expense, held in quarantine with storage fees, or have the pallet destroyed if re-treatment is not possible. The delays can also damage your relationship with the buyer.
    `,
    faqs: [
      {
        question: "What does IPPC-certified mean for a pallet?",
        answer:
          "It means the pallet was treated by an approved method (most commonly heat treatment at 56°C core for 30 minutes), stamped with the official IPPC mark, and produced by a manufacturer registered with the national plant protection authority, which in Sri Lanka is the NPQS.",
      },
      {
        question: "Does my freight forwarder check whether my pallets are IPPC-certified?",
        answer:
          "Usually not. Most freight forwarders focus on documents and logistics, not on the pallet stamp. Responsibility for pallet compliance falls on the exporter.",
      },
      {
        question: "What happens if my shipment arrives on a non-certified pallet?",
        answer:
          "It can be re-treated at your expense, held in quarantine with storage fees, or have the pallet destroyed if re-treatment is not possible. The delays can also damage your relationship with the buyer.",
      },
    ],
  },
  {
    slug: "standard-pallet-sizes-sri-lanka",
    title: "Standard Pallet Sizes for Sri Lankan Exporters: Which One Do You Need?",
    seoTitle: "Standard Pallet Sizes for Sri Lankan Exporters",
    date: "2026-05-22",
    lastUpdated: "2026-07-01",
    description:
      "Using the wrong pallet dimensions causes problems at the port, in the container, and at the destination warehouse. A guide to standard pallet sizes in international trade.",
    content: `
The most common export pallet size used by Sri Lankan exporters is 1200×1000mm, followed by 1200×800mm for European markets and 1100×1100mm for Asian and Australian destinations. Using the wrong size wastes container space and can cause loading problems at the destination warehouse.

Choosing the right pallet size is more important than most exporters realise. The wrong dimensions can mean wasted container space, rejected shipments, or pallets that don't fit the destination warehouse's racking system. Here's everything you need to know about standard pallet sizes used in international trade — and which one is right for your cargo.

## Why Pallet Size Matters

Pallet size affects how efficiently your goods fit inside a shipping container, whether the pallet is compatible with the destination warehouse's forklift and racking system, and how your freight costs are calculated. Most shipping containers and warehouse racking systems are designed around specific pallet dimensions. Using a non-standard size can reduce container utilisation and increase your freight cost per unit.

## The Most Common International Pallet Sizes

### 1200 × 1000 mm — General Export Standard

This is the most widely used pallet size in international trade and the standard recommended by ISO. It fits efficiently in standard 20-foot and 40-foot shipping containers and is compatible with the racking and forklift systems used in most warehouses across Asia, the Middle East, and beyond.

If you're unsure which size to use and your destination is outside Europe or North America, this is usually the safest choice.

### 1200 × 800 mm — Euro Pallet (EUR/EPAL)

The Euro pallet is the standard for the European market. It is used across all EU member states and is the format required by many European importers and logistics operators. If you are exporting to Germany, the Netherlands, France, Italy, or any other EU country, your buyer may specifically request this size.

Two Euro pallets fit precisely side by side in a standard European truck — making this size highly optimised for European logistics networks.

### 1219 × 1016 mm — North American Standard (48″ × 40″)

This is the standard pallet size used in the United States and Canada. If you are exporting to North America, many buyers and distribution centres will expect this format. It is slightly larger than the Euro pallet and is optimised for North American truck and warehouse dimensions.

### 1100 × 1100 mm — Asia/Pacific Standard

Used widely across Japan, Australia, and parts of Southeast Asia. If your primary export market is Japan, South Korea, or Australia, this size may be required by your importer.

### Custom Sizes

For industrial, machinery, or oversized cargo, custom pallet sizes are sometimes necessary. CeyPall manufactures pallets to any specification with full ISPM 15 heat treatment.

## Which Size Should You Use?

- Exporting to Europe: 1200 × 800 mm (Euro pallet)
- Exporting to the USA or Canada: 1219 × 1016 mm
- Exporting to Japan or Australia: 1100 × 1100 mm
- Exporting to Asia, Middle East, or general markets: 1200 × 1000 mm
- Oversized or special cargo: Custom dimensions on request

If you are unsure, contact your freight forwarder or the destination importer to confirm their requirements before placing your pallet order.

## A Note on Container Efficiency

A standard 20-foot container can fit 9 pallets of 1200 × 1000 mm, or 11 Euro pallets (1200 × 800 mm). A 40-foot container can fit 20 pallets of 1200 × 1000 mm (allowing 50 mm loading clearance). Choosing the right size for your container type directly impacts your cost per shipment.

## Order ISPM 15 Pallets in Any Size

CeyPall manufactures all standard international pallet sizes — and custom dimensions on request — with full ISPM 15 heat treatment, IPPC stamping, and treatment certificates. Island-wide delivery across Sri Lanka.

## Frequently asked questions

### What is the most common export pallet size in Sri Lanka?

1200 × 1000 mm is the most widely used export pallet size. Use 1200 × 800 mm Euro pallets for Europe, 1219 × 1016 mm (48 × 40 inches) for the USA and Canada, and 1100 × 1100 mm for Japan and Australia.

### How many pallets fit in a 20-foot container?

9 pallets of 1200 × 1000 mm, or 11 Euro pallets of 1200 × 800 mm. A 40-foot container fits 20 pallets of 1200 × 1000 mm (allowing 50 mm loading clearance).

### Can I order a custom pallet size for export?

Yes. Custom sizes are common for industrial, machinery or oversized cargo. CeyPall manufactures pallets to any specification with full ISPM 15 heat treatment.
    `,
    faqs: [
      {
        question: "What is the most common export pallet size in Sri Lanka?",
        answer:
          "1200 × 1000 mm is the most widely used export pallet size. Use 1200 × 800 mm Euro pallets for Europe, 1219 × 1016 mm (48 × 40 inches) for the USA and Canada, and 1100 × 1100 mm for Japan and Australia.",
      },
      {
        question: "How many pallets fit in a 20-foot container?",
        answer:
          "9 pallets of 1200 × 1000 mm, or 11 Euro pallets of 1200 × 800 mm. A 40-foot container fits 20 pallets of 1200 × 1000 mm (allowing 50 mm loading clearance).",
      },
      {
        question: "Can I order a custom pallet size for export?",
        answer:
          "Yes. Custom sizes are common for industrial, machinery or oversized cargo. CeyPall manufactures pallets to any specification with full ISPM 15 heat treatment.",
      },
    ],
  },
  {
    slug: "heat-treatment-vs-methyl-bromide-fumigation",
    title: "Heat Treatment vs Methyl Bromide Fumigation: What Exporters Need to Know",
    seoTitle: "Heat Treatment vs Methyl Bromide Fumigation",
    date: "2026-05-24",
    lastUpdated: "2026-07-01",
    description:
      "ISPM 15 allows two pallet treatments: heat treatment and methyl bromide fumigation — but one is being banned worldwide. What Sri Lankan exporters need to know.",
    content: `
Heat treatment is the preferred ISPM 15 method worldwide — it leaves no chemical residue, is accepted in all 195 IPPC member countries, and its effectiveness lasts the lifetime of the pallet. Methyl bromide fumigation is being phased out globally under the Montreal Protocol and is already banned in several countries.

When sourcing ISPM 15-certified pallets, there are two approved treatment methods: heat treatment (HT) and methyl bromide fumigation (MB). On paper, both satisfy the ISPM 15 standard — but in practice, only one is accepted in all major export markets. Here's what you need to know before your next shipment.

## The Two ISPM 15 Treatment Methods

### Heat Treatment (HT)

Heat treatment involves placing assembled pallets in a kiln chamber and raising the core temperature of the wood to 56°C, maintained for a minimum of 30 continuous minutes. This process kills all insects, larvae, and eggs living inside the timber without the use of any chemicals.

After heat treatment, the pallet is stamped with "HT" as part of the IPPC mark.

Heat treatment is the method used by CeyPall for all export pallets.

### Methyl Bromide Fumigation (MB)

Methyl bromide fumigation involves exposing pallets to a toxic gas — methyl bromide — which penetrates the wood and kills pests. It was widely used before the environmental risks became clear.

After fumigation, the pallet is stamped with "MB" as part of the IPPC mark.

## Why Methyl Bromide is Being Phased Out

Methyl bromide is an ozone-depleting substance listed under the Montreal Protocol. Its use has been progressively restricted since the 1990s and is now banned or heavily regulated in most developed countries.

More importantly for exporters: the European Union no longer accepts MB-treated pallets. Since 2010, all wooden packaging entering the EU must be treated with heat treatment (HT), not methyl bromide. This effectively rules out MB-treated pallets for any EU-bound shipment.

## Which Treatment is Accepted Where?

- European Union: HT only — MB is not accepted
- United States: Both HT and MB are accepted
- United Kingdom: HT only (aligned with EU policy post-Brexit)
- Australia: Both HT and MB are accepted, but HT is preferred
- China: Both accepted
- Middle East: Both accepted

Given that the EU, UK, and an increasing number of other markets reject MB-treated pallets, heat treatment is the universally safe choice. An HT-stamped pallet will never be rejected on treatment grounds in any ISPM 15-compliant country. An MB-stamped pallet may be rejected at the EU border.

## The Practical Advice

If you are exporting to the EU or UK — or if you export to multiple markets and want one pallet type that works everywhere — always use heat-treated (HT) pallets.

At CeyPall, all of our export pallets are heat-treated to 56°C core temperature for a minimum of 30 minutes, stamped HT, and supplied with a treatment certificate. We do not offer methyl bromide fumigation, and we recommend against it for any Sri Lankan exporter targeting international markets.

## Summary

- Heat treatment (HT): Accepted in all ISPM 15 countries including the EU. The recommended method.
- Methyl bromide (MB): Banned in the EU and UK. Not suitable for European shipments.

When in doubt, choose HT. It's safer, cleaner, and accepted everywhere.

## Frequently asked questions

### Does the EU accept methyl bromide treated pallets?

No. Since 2010 all wooden packaging entering the EU must be heat treated (HT). The UK follows the same rule, so MB-stamped pallets can be rejected at EU and UK borders.

### Why is methyl bromide being phased out?

Methyl bromide is an ozone-depleting substance listed under the Montreal Protocol. Its use has been restricted since the 1990s and is now banned or heavily regulated in most developed countries.

### Which ISPM 15 treatment is safest for exporters?

Heat treatment (HT). It leaves no chemical residue and is accepted in every ISPM 15 country, so an HT-stamped pallet will not be rejected on treatment grounds. CeyPall uses heat treatment for all export pallets.
    `,
    faqs: [
      {
        question: "Does the EU accept methyl bromide treated pallets?",
        answer:
          "No. Since 2010 all wooden packaging entering the EU must be heat treated (HT). The UK follows the same rule, so MB-stamped pallets can be rejected at EU and UK borders.",
      },
      {
        question: "Why is methyl bromide being phased out?",
        answer:
          "Methyl bromide is an ozone-depleting substance listed under the Montreal Protocol. Its use has been restricted since the 1990s and is now banned or heavily regulated in most developed countries.",
      },
      {
        question: "Which ISPM 15 treatment is safest for exporters?",
        answer:
          "Heat treatment (HT). It leaves no chemical residue and is accepted in every ISPM 15 country, so an HT-stamped pallet will not be rejected on treatment grounds. CeyPall uses heat treatment for all export pallets.",
      },
    ],
  },
  {
    slug: "how-to-read-ippc-stamp",
    title: "How to Read the IPPC Stamp on a Wooden Pallet",
    date: "2026-05-26",
    lastUpdated: "2026-07-01",
    description:
      "The IPPC stamp on a wooden pallet contains several pieces of information — but many exporters don't know how to read it. Here's exactly what each part of the mark means.",
    content: `
The IPPC stamp on a wooden pallet contains four pieces of information: the IPPC wheat sheaf logo, the two-letter country code (LK for Sri Lanka), the treatment provider's registration number assigned by the national plant protection authority, and the treatment code (HT for heat treatment). Customs officers worldwide are trained to verify each component.

Every ISPM 15-compliant wooden pallet carries an IPPC mark — a stamp burned, branded, or ink-marked directly into the wood. But what does each part of the mark actually mean? And how do you know if a stamp is genuine? Here's a complete guide.

## Why the IPPC Stamp Matters

The IPPC stamp is the only internationally recognised proof that a wooden pallet has been treated and certified under ISPM 15. Without this mark, customs authorities in over 180 countries can reject, re-treat, or destroy the pallet — along with your goods.

Even if a pallet has genuinely been heat-treated, it is considered non-compliant if it does not carry the correct IPPC mark. The stamp is not optional.

## What the IPPC Stamp Contains

A standard IPPC mark includes four components:

### 1. The IPPC Wheat Symbol

The distinctive wheat-ear symbol identifies the mark as an official IPPC certification. It must appear on every compliant pallet and cannot be reproduced by uncertified manufacturers.

### 2. The Country Code

This is the ISO two-letter country code indicating where the pallet was manufactured and treated. For pallets made in Sri Lanka, this will be LK.

If you see a pallet stamped with LK, it was produced in Sri Lanka. Other common codes include CN (China), IN (India), MY (Malaysia), and DE (Germany).

### 3. The Producer/Treatment Provider Code

This is a unique registration number assigned to the manufacturer by the national plant protection authority. In Sri Lanka, these codes are issued by the National Plant Quarantine Service (NPQS).

This code traces the pallet back to its specific manufacturer. If there is ever a compliance question, customs authorities use this number to verify the producer's registration status.

### 4. The Treatment Method

This abbreviation indicates how the pallet was treated:

- HT — Heat Treatment (core temperature of 56°C for 30 minutes minimum)
- MB — Methyl Bromide Fumigation (being phased out; not accepted in the EU)
- DH — Dielectric Heating (a newer method, less commonly used)

Always check for HT if your shipment is bound for the EU, UK, or any market that no longer accepts MB.

## What a Valid IPPC Stamp Looks Like

A complete, valid mark will show all four elements together: the wheat symbol, the country code, the producer registration number, and the treatment abbreviation. The mark is typically applied to at least two opposite sides of the pallet so it is visible regardless of how the pallet is oriented.

## Red Flags: Signs of a Non-Compliant Stamp

Watch out for pallets that have a stamp missing any of the four components, a treatment method of "MB" on EU-bound shipments, a producer code that cannot be verified with the national authority, or a stamp that appears printed on a label rather than marked directly into the wood — labels can be removed or transferred and are not accepted as genuine IPPC marks.

## CeyPall's IPPC Registration

CeyPall (Pvt) Ltd is officially registered with the National Plant Quarantine Service of Sri Lanka. Every pallet we manufacture carries our registered IPPC mark — including the LK country code, our unique producer code, and the HT treatment designation. A treatment certificate is provided with every order.

If a customer or customs authority ever needs to verify our registration, we can provide our NPQS certification documents on request.

## Frequently asked questions

### What are the four parts of an IPPC stamp?

The IPPC wheat symbol, the two-letter country code (LK for Sri Lanka), the producer or treatment provider code issued by the national plant protection authority, and the treatment code such as HT for heat treatment.

### What does HT, MB or DH mean on a pallet?

HT means heat treatment (56°C core for at least 30 minutes), MB means methyl bromide fumigation (not accepted in the EU), and DH means dielectric heating, a newer and less common method.

### Is an IPPC stamp on a label or sticker valid?

No. The mark must be applied directly to the wood. Labels can be removed or transferred and are not accepted as genuine IPPC marks.

### Where should the IPPC stamp appear on a pallet?

The mark is typically applied to at least two opposite sides of the pallet so it is visible however the pallet is oriented.
    `,
    faqs: [
      {
        question: "What are the four parts of an IPPC stamp?",
        answer:
          "The IPPC wheat symbol, the two-letter country code (LK for Sri Lanka), the producer or treatment provider code issued by the national plant protection authority, and the treatment code such as HT for heat treatment.",
      },
      {
        question: "What does HT, MB or DH mean on a pallet?",
        answer:
          "HT means heat treatment (56°C core for at least 30 minutes), MB means methyl bromide fumigation (not accepted in the EU), and DH means dielectric heating, a newer and less common method.",
      },
      {
        question: "Is an IPPC stamp on a label or sticker valid?",
        answer:
          "No. The mark must be applied directly to the wood. Labels can be removed or transferred and are not accepted as genuine IPPC marks.",
      },
      {
        question: "Where should the IPPC stamp appear on a pallet?",
        answer:
          "The mark is typically applied to at least two opposite sides of the pallet so it is visible however the pallet is oriented.",
      },
    ],
  },
  {
    slug: "vacuum-pressure-impregnated-vs-heat-treated-pallets",
    title: "Vacuum Pressure Impregnated vs Heat-Treated Pallets: Which Do You Need?",
    seoTitle: "Vacuum Pressure Impregnated vs Heat-Treated Pallets",
    date: "2026-05-28",
    description:
      "CeyPall offers heat-treated pallets for export and vacuum pressure impregnated pallets for long-term storage. Here's how to choose the right one for your needs.",
    content: `
Heat-treated pallets are required for international export — they carry the IPPC stamp and meet ISPM 15 phytosanitary standards. Vacuum pressure impregnated pallets are for long-term warehouse and racking use — they are not ISPM 15 certified but carry a warranty of up to 6 years against pest contamination.

<div class="overflow-x-auto my-6"><table style="width:100%;border-collapse:collapse;font-size:0.8125rem;font-family:inherit"><thead><tr style="background-color:#1c2c1e;color:#f5f0e8"><th style="text-align:left;padding:10px 14px;font-weight:600">Feature</th><th style="text-align:left;padding:10px 14px;font-weight:600">Heat Treated (HT)</th><th style="text-align:left;padding:10px 14px;font-weight:600">Vacuum Pressure Impregnated (VPI)</th></tr></thead><tbody><tr style="border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">Purpose</td><td style="padding:10px 14px;color:#555">International export</td><td style="padding:10px 14px;color:#555">Long-term warehouse &amp; racking</td></tr><tr style="background:#f9f7f3;border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">ISPM 15 certified</td><td style="padding:10px 14px;color:#555">Yes</td><td style="padding:10px 14px;color:#555">No</td></tr><tr style="border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">IPPC stamp</td><td style="padding:10px 14px;color:#555">Yes</td><td style="padding:10px 14px;color:#555">No</td></tr><tr style="background:#f9f7f3;border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">Treatment method</td><td style="padding:10px 14px;color:#555">Kiln heat to 56°C core, 30 min</td><td style="padding:10px 14px;color:#555">Boron Borax under up to 10 bar pressure</td></tr><tr style="border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">Pest protection</td><td style="padding:10px 14px;color:#555">Lifetime of pallet</td><td style="padding:10px 14px;color:#555">Up to 6 years (warranted)</td></tr><tr style="background:#f9f7f3;border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">Chemical residue</td><td style="padding:10px 14px;color:#555">None</td><td style="padding:10px 14px;color:#555">Boron Borax (non-toxic)</td></tr><tr style="border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">Moisture reduction</td><td style="padding:10px 14px;color:#555">Yes — below 15% MC</td><td style="padding:10px 14px;color:#555">No</td></tr><tr style="background:#f9f7f3;border-bottom:1px solid #e0dbd0"><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">Best for</td><td style="padding:10px 14px;color:#555">Tea, apparel, coconut, rubber export</td><td style="padding:10px 14px;color:#555">Warehousing, racking, long-term storage</td></tr><tr><td style="padding:10px 14px;font-weight:600;color:#1c2c1e">Available from CeyPall</td><td style="padding:10px 14px;color:#555">Yes</td><td style="padding:10px 14px;color:#555">Yes</td></tr></tbody></table></div>

Not all treated pallets are the same. CeyPall manufactures two distinct types: heat-treated pallets designed for international export, and vacuum pressure impregnated (VPI) pallets designed for long-term warehouse and storage use. Choosing the right type can save you money and protect your goods. Here's how they compare.

## Heat-Treated Pallets (ISPM 15 Export Pallets)

### What they are

Heat-treated pallets are the standard for international shipping. The assembled pallet is placed in a heat treatment chamber and the core temperature of the wood is raised to 56°C and held for a minimum of 30 minutes. This process kills any insects, larvae, or eggs present in the timber.

### Who they are for

Heat-treated pallets are required for any shipment leaving Sri Lanka on a wooden pallet bound for countries that have adopted ISPM 15 — which includes over 180 countries worldwide. If you are an exporter, this is the pallet you need.

### What they include

Every heat-treated pallet from CeyPall comes with the IPPC stamp burned into the wood, a treatment certificate confirming ISPM 15 compliance, and boron chemical pre-treatment as a standard baseline before heat treatment is applied.

### Limitations

Heat-treated pallets are optimised for export use. For pallets that will remain in a warehouse for months or years, the heat treatment alone does not provide the long-term chemical protection of vacuum pressure impregnation.

## Vacuum Pressure Impregnated Pallets (VPI Storage Pallets)

### What they are

Vacuum pressure impregnation (VPI) is a process in which a Boron Borax chemical solution is forced deep into the structure of the wood under pressures of up to 10 bar (145 PSI). Unlike a surface dip or standard boron pre-treatment, VPI drives the preservative to the core of every plank and block — providing deep, lasting protection.

### Who they are for

VPI pallets are designed for warehousing, racking systems, and any application where pallets are used in fixed storage rather than exported. They are ideal for manufacturers, logistics companies, and distributors who need pallets that will last for years in a warehouse environment.

### The 6-year warranty

CeyPall's VPI pallets carry a warranty of up to 6 years against pest contamination. This is significantly longer than the protection offered by standard heat-treated pallets used in a storage context.

### Limitations

VPI pallets are not ISPM 15 export pallets. They are not intended for international shipping and do not carry the IPPC stamp. If you need pallets for export, you need heat-treated pallets.

## Side-by-Side Comparison

### Purpose
- Heat-Treated: International export
- VPI: Long-term warehouse storage

### Treatment method
- Heat-Treated: 56°C core for 30 minutes
- VPI: Boron Borax under up to 10 bar pressure

### ISPM 15 compliant
- Heat-Treated: Yes
- VPI: Not required for storage use

### IPPC stamped
- Heat-Treated: Yes
- VPI: No

### Pest warranty
- Heat-Treated: Standard
- VPI: Up to 6 years

### Best for
- Heat-Treated: Exporters, freight forwarders
- VPI: Manufacturers, warehouse operators

## Which Should You Order?

If you are shipping goods internationally, order heat-treated ISPM 15 pallets. If you are building or upgrading a warehouse racking system, or need pallets for long-term internal use, order vacuum pressure impregnated pallets.

If you need both — some companies export goods on heat-treated pallets and store goods internally on VPI pallets — CeyPall can supply both types. Contact us to discuss your requirements.

## Frequently asked questions

### Can VPI pallets be used for export?

No. Vacuum pressure impregnated (VPI) pallets are not ISPM 15 export pallets and do not carry the IPPC stamp. For international shipping you need heat-treated pallets.

### How long do VPI pallets last?

CeyPall's VPI pallets carry a warranty of up to 6 years against pest contamination, which makes them suited to warehousing and racking.

### How does vacuum pressure impregnation work?

A Boron Borax solution is forced deep into the wood under pressures of up to 10 bar (145 PSI), driving the preservative to the core of every plank and block.
    `,
    faqs: [
      {
        question: "Can VPI pallets be used for export?",
        answer:
          "No. Vacuum pressure impregnated (VPI) pallets are not ISPM 15 export pallets and do not carry the IPPC stamp. For international shipping you need heat-treated pallets.",
      },
      {
        question: "How long do VPI pallets last?",
        answer:
          "CeyPall's VPI pallets carry a warranty of up to 6 years against pest contamination, which makes them suited to warehousing and racking.",
      },
      {
        question: "How does vacuum pressure impregnation work?",
        answer:
          "A Boron Borax solution is forced deep into the wood under pressures of up to 10 bar (145 PSI), driving the preservative to the core of every plank and block.",
      },
    ],
  },
  {
    slug: "why-shipments-get-rejected-customs-pallet-issues",
    title: "5 Pallet-Related Reasons Sri Lankan Export Shipments Get Rejected at Customs",
    seoTitle: "5 Pallet Reasons Export Shipments Get Rejected at Customs",
    date: "2026-05-30",
    description:
      "Many customs rejections come from avoidable pallet compliance issues. Here are the five most common pallet-related reasons Sri Lankan shipments get stopped abroad.",
    content: `
The five most common pallet-related reasons Sri Lankan export shipments get rejected at customs are: missing or invalid IPPC stamp, damaged or repaired pallets that were not re-treated, bark remaining on the timber, using a non-registered treatment provider, and pallet components replaced after treatment without re-stamping.

A customs rejection at a foreign port can mean days of delays, significant unexpected costs, and damage to your relationship with the buyer. Many rejections that Sri Lankan exporters face are caused not by the goods themselves, but by the pallets carrying them. Here are the five most common pallet-related reasons — and how to avoid every one of them.

## 1. No IPPC Stamp on the Pallet

This is the single most common reason wooden packaging is stopped at customs. If the pallet does not carry the IPPC mark — the official stamp confirming ISPM 15 compliance — it will be flagged regardless of whether it was actually treated.

The IPPC stamp must be physically burned, branded, or ink-marked into the wood. It must show the country code, producer registration number, and treatment method. Labels are not acceptable.

How to avoid it: Source your pallets from a registered IPPC manufacturer. Every pallet from CeyPall carries the IPPC mark as standard.

## 2. Wrong Treatment Method for the Destination Country

Pallets stamped "MB" (methyl bromide fumigation) are not accepted in the European Union or the United Kingdom. Exporters who purchase MB-treated pallets and ship them to European buyers will face rejection at the EU border, regardless of whether the treatment was carried out correctly.

How to avoid it: Always use heat-treated (HT) pallets. HT is accepted in all ISPM 15 countries including the EU, USA, UK, Australia, and the Middle East.

## 3. Missing or Invalid Treatment Certificate

Many customs authorities — particularly in the EU and Australia — require a treatment certificate accompanying the shipment, not just the stamp on the pallet. If no certificate is provided, or if the certificate does not match the details on the pallet, the shipment may be held for further inspection.

How to avoid it: Ensure your pallet manufacturer provides a treatment certificate with every order. CeyPall issues an official heat treatment certificate for every batch produced.

## 4. Damaged or Illegible IPPC Stamp

A pallet that has been dropped, soaked, or roughly handled may have a stamp that is partially obscured or illegible. Customs inspectors are trained to identify incomplete or damaged marks and may flag them for inspection.

How to avoid it: Inspect your pallets before loading. The IPPC mark should be clearly visible on at least two opposite sides of the pallet. If the stamp is damaged, do not use the pallet for export.

## 5. Using Non-IPPC Pallets from a Third Party

Some exporters arrange their own pallets through informal channels — purchasing from small local suppliers, reusing pallets, or using pallets provided by a freight forwarder who sources them cheaply. If these pallets are not produced by a registered IPPC manufacturer, they may not be compliant regardless of what any paperwork says.

How to avoid it: Always source from a verified NPQS-registered manufacturer. Ask for the manufacturer's IPPC registration number and check it against the NPQS register if in doubt.

## The Cost of Getting It Wrong

A customs rejection can mean storage fees at the destination port while the issue is resolved, re-treatment costs at the destination (if available), the cost of returning goods to Sri Lanka if re-treatment is not possible, and delayed delivery that damages your relationship with the buyer.

These costs almost always exceed the price difference between a certified and uncertified pallet. The safest approach is to get it right the first time.

## CeyPall Eliminates These Risks

Every pallet manufactured by CeyPall is produced under our NPQS-certified heat treatment programme, carries the official IPPC stamp, and is supplied with a treatment certificate. We supply ISPM 15-compliant export pallets to exporters across every sector in Sri Lanka, with no minimum order.

## Frequently asked questions

### What is the most common pallet reason for a customs rejection?

A missing IPPC stamp. Without the IPPC mark, wooden packaging is flagged whether or not it was actually treated.

### Can a damaged or illegible IPPC stamp cause a rejection?

Yes. Customs inspectors are trained to spot incomplete or damaged marks. Inspect pallets before loading and do not use any pallet whose stamp is damaged.

### Do I need a treatment certificate as well as the stamp?

Many customs authorities, particularly in the EU and Australia, ask for a treatment certificate with the shipment. If it is missing or does not match the pallets, the shipment may be held for inspection.
    `,
    faqs: [
      {
        question: "What is the most common pallet reason for a customs rejection?",
        answer:
          "A missing IPPC stamp. Without the IPPC mark, wooden packaging is flagged whether or not it was actually treated.",
      },
      {
        question: "Can a damaged or illegible IPPC stamp cause a rejection?",
        answer:
          "Yes. Customs inspectors are trained to spot incomplete or damaged marks. Inspect pallets before loading and do not use any pallet whose stamp is damaged.",
      },
      {
        question: "Do I need a treatment certificate as well as the stamp?",
        answer:
          "Many customs authorities, particularly in the EU and Australia, ask for a treatment certificate with the shipment. If it is missing or does not match the pallets, the shipment may be held for inspection.",
      },
    ],
  },
  {
    slug: "how-to-choose-pallet-supplier-sri-lanka",
    title: "How to Choose the Right Pallet Supplier in Sri Lanka",
    date: "2026-06-01",
    description:
      "Not every pallet manufacturer in Sri Lanka is IPPC-registered or ISPM 15-capable. Here's what to look for — and the questions to ask before placing an order.",
    content: `
The most important thing to check when choosing a pallet supplier in Sri Lanka is whether they are registered with the National Plant Quarantine Service (NPQS) as an approved ISPM 15 heat treatment provider. Only NPQS-registered suppliers can legally issue IPPC-stamped pallets accepted at international ports.

With export volumes growing and compliance standards tightening, choosing the right pallet supplier in Sri Lanka is more important than ever. A wrong choice can lead to rejected shipments, delays, and unexpected costs. Here's a practical guide to evaluating suppliers and making the right decision.

## The Most Important Factor: NPQS Registration

The first and most critical question to ask any pallet supplier is: are you registered with the National Plant Quarantine Service of Sri Lanka?

Only NPQS-registered manufacturers are authorised to produce ISPM 15-certified, IPPC-stamped pallets in Sri Lanka. An unregistered supplier cannot legally issue treatment certificates or apply the IPPC mark — regardless of what their sales team tells you.

Ask for the supplier's NPQS registration number and verify it directly with the Department of Agriculture if needed.

## What to Look For in a Pallet Supplier

### Verified IPPC Registration

As above, NPQS registration is non-negotiable for export pallets. If the supplier cannot provide a registration number, do not use them for international shipments.

### Treatment Certificate with Every Order

A genuine ISPM 15-compliant supplier will issue an official heat treatment certificate with every batch. This document confirms the treatment date, temperature, duration, and the pallet count. It is required by many customs authorities and should accompany your shipping documents.

If a supplier charges extra for the certificate or cannot produce one, that is a serious warning sign.

### Heat Treatment Infrastructure

Ask the supplier whether they operate their own heat treatment chambers on-site, or whether they outsource treatment to a third party. Suppliers with on-site chambers have tighter control over the treatment process and can more reliably guarantee compliance.

### Quality of Timber

The timber species used in pallet manufacturing affects durability and load-bearing capacity. The two most commonly used species in Sri Lanka are rubber wood and Lunumidella — both well suited for pallet construction due to their structural strength. Ask about the timber source and whether it is locally sourced.

### Custom Size Capability

If your cargo has specific pallet size requirements — for example, a European buyer requiring 1200 × 800 mm Euro pallets, or an unusual industrial dimension — confirm that the supplier can manufacture to your exact specification with full ISPM 15 treatment.

### Delivery Capacity

Check whether the supplier can deliver to your location across Sri Lanka and whether they can meet your order volumes and lead times. Island-wide delivery capability is particularly important for manufacturers and exporters outside Colombo.

## Questions to Ask Before Placing an Order

- Are you NPQS-registered? What is your registration number?
- Do you provide a treatment certificate with every order?
- What is your heat treatment process — what temperature and duration?
- Can you manufacture to custom sizes?
- What timber species do you use?
- What are your typical lead times for an order of [X] pallets?
- Can you provide references from current clients?

## Red Flags to Watch For

- Cannot provide an NPQS registration number
- Offers pallets at unusually low prices without explanation
- Cannot produce a sample treatment certificate
- Vague about the heat treatment process ("we treat all our pallets" without specifics)
- No on-site heat treatment facility

## Why Established Suppliers Cost More — and Why It's Worth It

An NPQS-registered manufacturer invests in heat treatment infrastructure, quality controls, and compliance documentation. A low-cost informal supplier has none of these costs — and none of these protections.

The price difference between a certified and uncertified pallet is small compared to the cost of a single customs rejection. Experienced exporters consistently choose compliance over cost savings.

## About CeyPall

CeyPall (Pvt) Ltd manufactures ISPM 15-certified wooden pallets in Kochchikade. We are NPQS-registered, IPPC-stamped, and supply treatment certificates with every order. We manufacture all standard international sizes and custom dimensions, using locally sourced rubber wood and Lunumidella, with island-wide delivery across Sri Lanka.

## Frequently asked questions

### What is the most important thing to check in a Sri Lankan pallet supplier?

Whether they are registered with the National Plant Quarantine Service (NPQS) as an ISPM 15 heat treatment provider. Ask for their registration number and verify it with the Department of Agriculture if needed.

### What questions should I ask a pallet supplier before ordering?

Ask for their NPQS registration number, whether a treatment certificate comes with every order, their treatment temperature and duration, custom size capability, timber species, lead times for your volume, and client references.

### What are the red flags when choosing a pallet supplier?

No NPQS registration number, unexplained low prices, no sample treatment certificate, vague answers about the heat treatment process, and no on-site heat treatment facility.
    `,
    faqs: [
      {
        question: "What is the most important thing to check in a Sri Lankan pallet supplier?",
        answer:
          "Whether they are registered with the National Plant Quarantine Service (NPQS) as an ISPM 15 heat treatment provider. Ask for their registration number and verify it with the Department of Agriculture if needed.",
      },
      {
        question: "What questions should I ask a pallet supplier before ordering?",
        answer:
          "Ask for their NPQS registration number, whether a treatment certificate comes with every order, their treatment temperature and duration, custom size capability, timber species, lead times for your volume, and client references.",
      },
      {
        question: "What are the red flags when choosing a pallet supplier?",
        answer:
          "No NPQS registration number, unexplained low prices, no sample treatment certificate, vague answers about the heat treatment process, and no on-site heat treatment facility.",
      },
    ],
  },
  {
    slug: "wooden-pallets-for-tea-export-sri-lanka",
    title: "Wooden Pallets for Tea Export from Sri Lanka: What You Need to Know",
    seoTitle: "Wooden Pallets for Tea Export from Sri Lanka",
    date: "2026-06-01",
    description:
      "If you export Ceylon tea, your pallets must meet strict ISPM 15 requirements. Here's what Sri Lankan tea exporters need to know about pallet compliance.",
    content: `
Wooden pallets used for Ceylon tea export must be ISPM 15 certified with a valid IPPC stamp — this applies to every destination market Sri Lanka exports tea to, including Iraq, Russia, Turkey, Iran, the UAE, Japan and all EU countries. Non-compliant pallets risk quarantine or rejection of the entire tea consignment.

Sri Lanka is the world's fourth-largest tea exporter, shipping hundreds of millions of kilograms of Ceylon tea to markets across Europe, the Middle East, Russia, China, and beyond. For tea exporters, pallet compliance is not optional — it is a condition of market entry in almost every destination.

## Why Tea Exporters Need ISPM 15 Pallets

Tea is typically exported in cartons, chests, or bulk bags stacked on wooden pallets. When those pallets leave Sri Lanka on a container ship, they enter the biosecurity system of the destination country at the port of arrival.

Countries that have adopted ISPM 15 — including all of Sri Lanka's major tea export markets — require wooden pallets to be heat-treated and IPPC-stamped. Non-compliant pallets can be quarantined or destroyed, along with the tea they carry.

## Key Tea Export Markets and Their Requirements

### European Union

The EU is one of Sri Lanka's largest tea markets. All wooden packaging entering the EU must carry the IPPC mark with HT (heat treatment) designation. Methyl bromide-treated pallets are not accepted. Treatment certificates are recommended for each shipment.

### United Kingdom

Post-Brexit, the UK maintains the same ISPM 15 requirements as the EU. HT-stamped pallets with treatment certificates are required.

### Russia and CIS Countries

Russia and neighbouring countries have adopted ISPM 15. IPPC-stamped, heat-treated pallets are required for all wooden packaging.

### Middle East (UAE, Saudi Arabia, Qatar)

All Gulf Cooperation Council countries require ISPM 15-compliant pallets. This is particularly relevant given the volume of Ceylon tea shipped to the Middle East.

### China

China requires ISPM 15-compliant wooden packaging for all imports. Both HT and MB treatment methods are accepted, though HT is recommended.

## Pallet Sizes for Tea Export

Ceylon tea is most commonly exported on 1200 × 1000 mm pallets — the general international standard — or 1200 × 800 mm Euro pallets for European buyers. For bulk tea in large containers, custom sizes are sometimes required.

CeyPall manufactures all standard sizes with full ISPM 15 heat treatment, including custom dimensions to specification.

## The Importance of Treatment Certificates

Many tea buyers and importers — particularly in Europe and the Middle East — require a heat treatment certificate accompanying the pallet documentation. This certificate confirms the date of treatment, the temperature achieved, the duration, and the manufacturer's NPQS registration.

CeyPall issues an official treatment certificate with every order, formatted for use in export documentation.

## Ordering Pallets for Tea Export

For tea exporters, lead time and reliability are critical. Delays in pallet supply can hold up container loading and miss vessel cut-off times. CeyPall supplies pallets to tea exporters and manufacturers across Sri Lanka with island-wide delivery.

To discuss your pallet requirements for tea export, contact CeyPall directly. We will confirm sizes, quantities, lead times, and provide a quote.

For detailed information about tea pallet sizes, delivery regions, and FAQ, visit our dedicated [pallets for tea export](/pallets-for-tea-export) page. You can also check moisture levels with our [Moisture Content Calculator](/moisture-content-calculator) and plan container loading with our [Container Pallet Calculator](/container-pallet-calculator).

## Frequently asked questions

### Do tea export pallets need to be ISPM 15 certified?

Yes. All of Sri Lanka's major tea markets, including the EU, UK, Russia, the Middle East and China, require heat-treated, IPPC-stamped wooden pallets.

### What pallet size is used for Ceylon tea export?

Most commonly 1200 × 1000 mm, or 1200 × 800 mm Euro pallets for European buyers. Custom sizes are sometimes used for bulk tea.

### Do tea buyers ask for a heat treatment certificate?

Many do, particularly in Europe and the Middle East. The certificate confirms treatment date, temperature, duration and the manufacturer's NPQS registration. CeyPall issues one with every order.
    `,
    faqs: [
      {
        question: "Do tea export pallets need to be ISPM 15 certified?",
        answer:
          "Yes. All of Sri Lanka's major tea markets, including the EU, UK, Russia, the Middle East and China, require heat-treated, IPPC-stamped wooden pallets.",
      },
      {
        question: "What pallet size is used for Ceylon tea export?",
        answer:
          "Most commonly 1200 × 1000 mm, or 1200 × 800 mm Euro pallets for European buyers. Custom sizes are sometimes used for bulk tea.",
      },
      {
        question: "Do tea buyers ask for a heat treatment certificate?",
        answer:
          "Many do, particularly in Europe and the Middle East. The certificate confirms treatment date, temperature, duration and the manufacturer's NPQS registration. CeyPall issues one with every order.",
      },
    ],
  },
  {
    slug: "pallet-requirements-exporting-to-eu-from-sri-lanka",
    title: "Pallet Requirements for Exporting to the EU from Sri Lanka",
    date: "2026-06-01",
    description:
      "The EU has some of the world's strictest wooden packaging rules. Here's what Sri Lankan exporters need to ensure their pallets are EU-compliant before a shipment leaves.",
    content: `
To export goods to the European Union from Sri Lanka, all wooden pallets must be ISPM 15 compliant — heat treated to 56°C core temperature for a minimum of 30 minutes and stamped with a valid IPPC mark. The EU enforces this at every port of entry with no exceptions.

The European Union is Sri Lanka's largest export market for goods including tea, apparel, rubber products, and spices. It also has some of the strictest biosecurity requirements for wooden packaging in the world. Here's exactly what Sri Lankan exporters need to know to ensure their pallets pass EU customs without issues.

## The EU's ISPM 15 Requirements

The European Union has fully adopted ISPM 15 and strictly enforces it at all EU ports of entry. Any wooden packaging material — including pallets, crates, dunnage, and wooden spools — that enters the EU without an IPPC mark can be seized, treated at the importer's expense, or destroyed.

The EU does not make exceptions based on the country of origin, the value of the goods, or the relationship between exporter and importer. Compliance is mandatory.

## Heat Treatment Only — MB is Not Accepted

This is the most important point for Sri Lankan exporters to understand: the EU does not accept wooden packaging treated with methyl bromide (MB). Since 2010, only heat treatment (HT) has been accepted for wooden packaging entering the EU.

If your pallet carries an MB stamp, it will be rejected at the EU border — regardless of whether the treatment was correctly carried out. Always use heat-treated (HT) pallets for any EU-bound shipment.

## What the IPPC Stamp Must Show

The IPPC mark on EU-bound pallets must include:
- The IPPC wheat symbol
- The country code LK (for Sri Lanka)
- The registered producer code issued by NPQS
- The letters HT indicating heat treatment

All four elements must be present and legible. Marks on labels are not accepted — the stamp must be physically applied to the wood.

## Treatment Certificates

While the IPPC stamp on the pallet is the primary compliance requirement, many EU importers, customs brokers, and port authorities also request a heat treatment certificate as part of the shipping documentation. This document confirms the producer's registration, the treatment date, the temperature and duration achieved, and the pallet count.

CeyPall provides an official heat treatment certificate with every order. Keep this document with your other export paperwork and make it available to your freight forwarder.

## Pallet Size for EU Shipments

The standard pallet size for European markets is the Euro pallet: 1200 × 800 mm. Most EU warehouses, distribution centres, and logistics operators are built around this format. While other sizes can technically be used, your EU buyer may specifically request 1200 × 800 mm, and using a different size may reduce efficiency in their receiving dock.

Confirm with your EU buyer before ordering pallets for a European shipment.

## EU Port Inspections

EU customs authorities carry out random and targeted inspections of wooden packaging at ports of entry. Shipments from certain origins are inspected more frequently. If your pallet is inspected and found to be non-compliant, the cost of re-treatment, storage, and potential destruction of the packaging falls entirely on the importer — which may result in a charge-back to you as the exporter.

## Checklist: Is Your Pallet EU-Compliant?

- Manufactured by an NPQS-registered producer in Sri Lanka
- Treated with heat treatment (HT) — not methyl bromide (MB)
- IPPC stamp present on at least two opposite sides of the pallet
- Stamp shows: IPPC wheat symbol, LK, producer code, HT
- Treatment certificate available to accompany shipping documents
- Pallet size confirmed with EU buyer (1200 × 800 mm for most European shipments)

## CeyPall Supplies EU-Compliant Pallets

CeyPall (Pvt) Ltd supplies EU-compliant ISPM 15 heat-treated pallets to Sri Lankan exporters. All pallets carry the HT stamp and are supplied with treatment certificates. We manufacture Euro-size (1200 × 800 mm) and all other standard international dimensions, with island-wide delivery across Sri Lanka.

## Frequently asked questions

### What pallets are required to export to the EU from Sri Lanka?

ISPM 15 pallets that are heat treated to 56°C core for at least 30 minutes and stamped with a valid IPPC mark showing the wheat symbol, LK, the NPQS producer code and HT.

### What pallet size do EU buyers expect?

Usually the Euro pallet, 1200 × 800 mm, which most EU warehouses and distribution centres are built around. Confirm with your buyer before ordering.

### Who pays if a pallet fails EU inspection?

The cost of re-treatment, storage and possible destruction falls on the importer, which is often charged back to the exporter.
    `,
    faqs: [
      {
        question: "What pallets are required to export to the EU from Sri Lanka?",
        answer:
          "ISPM 15 pallets that are heat treated to 56°C core for at least 30 minutes and stamped with a valid IPPC mark showing the wheat symbol, LK, the NPQS producer code and HT.",
      },
      {
        question: "What pallet size do EU buyers expect?",
        answer:
          "Usually the Euro pallet, 1200 × 800 mm, which most EU warehouses and distribution centres are built around. Confirm with your buyer before ordering.",
      },
      {
        question: "Who pays if a pallet fails EU inspection?",
        answer:
          "The cost of re-treatment, storage and possible destruction falls on the importer, which is often charged back to the exporter.",
      },
    ],
  },
  {
    slug: "sri-lanka-export-packaging-regulations-2026",
    title: "Sri Lanka Export Packaging Regulations in 2026: A Complete Guide for Exporters",
    seoTitle: "Sri Lanka Export Packaging Regulations in 2026",
    date: "2026-06-30",
    lastUpdated: "2026-09-05",
    description:
      "Sri Lanka's export packaging rules are tightening as phytosanitary enforcement intensifies. What exporters need to know about wooden packaging compliance in 2026.",
    content: `
Sri Lanka's export packaging regulations require all wooden packaging materials — pallets, crates, dunnage, and skids — used in international shipments to be ISPM 15 compliant, heat treated to 56°C core temperature for 30 minutes, and stamped with a valid IPPC mark. In 2026, enforcement at destination ports is stricter than ever.

If you export goods from Sri Lanka on wooden pallets, the regulatory landscape has never been more demanding. Destination countries are investing in automated scanning, stricter border inspections, and heavier penalties for non-compliance. Here is a complete guide to the regulations that affect Sri Lankan exporters in 2026.

## The Regulatory Framework

### ISPM 15 — The Global Standard

ISPM 15 (International Standards for Phytosanitary Measures No. 15) is the international standard governing wooden packaging materials in cross-border trade. It is administered by the IPPC (International Plant Protection Convention) under the UN Food and Agriculture Organization.

The standard requires that all solid wood packaging — including pallets, crates, dunnage, and blocking — be treated using an approved method and marked with the official IPPC stamp before crossing international borders.

Over 180 countries have adopted ISPM 15, including every major destination for Sri Lankan exports.

### NPQS — Sri Lanka's National Authority

In Sri Lanka, ISPM 15 compliance is overseen by the National Plant Quarantine Service (NPQS) under the Department of Agriculture. NPQS is responsible for registering and auditing heat treatment providers, issuing IPPC producer codes, and certifying that treatment facilities meet international standards.

Only NPQS-registered manufacturers can legally produce ISPM 15-certified pallets in Sri Lanka. Pallets from unregistered suppliers — regardless of how they were treated — are not compliant.

## What Sri Lankan Exporters Must Comply With

### 1. Heat Treatment Requirement

All wooden packaging used for export must be heat treated. The wood must reach a core temperature of 56°C maintained for a minimum of 30 continuous minutes. This kills insects, larvae, and pathogens that could pose a biosecurity risk at the destination country.

Methyl bromide fumigation (MB) is technically still permitted under ISPM 15 but is banned by the European Union, the United Kingdom, and increasingly restricted in other markets. For Sri Lankan exporters shipping to multiple destinations, heat treatment (HT) is the only universally accepted method.

### 2. IPPC Stamp

Every treated pallet must carry the official IPPC mark — physically applied to the wood by burning, branding, or permanent ink. The stamp must include the IPPC wheat symbol, the country code LK, the producer's NPQS registration number, and the treatment abbreviation HT.

Labels, stickers, and printed paper marks are not accepted. The stamp must be on at least two opposite sides of the pallet.

### 3. Treatment Certificate

A heat treatment certificate must accompany the shipment documentation. This certificate confirms the treatment date, temperature achieved, duration, batch reference, and the manufacturer's NPQS registration details.

Many customs authorities — particularly in the EU, Australia, and the Middle East — routinely request this document. Shipments without a treatment certificate face a higher risk of inspection and delay.

### 4. No Bark Requirement

Under ISPM 15, treated wood packaging must be free of bark. Small pieces of bark are permitted only if they are less than 3 cm wide (regardless of length) or less than 50 cm² in total area. Pallets with visible bark exceeding these thresholds can be rejected at the destination port.

## Key Destination Markets and Their 2026 Requirements

### European Union

The EU remains Sri Lanka's most demanding export market for packaging compliance. Only HT-stamped pallets are accepted — MB treatment has been banned since 2010. The EU has increased the frequency of random phytosanitary inspections at ports, particularly for shipments from tropical-origin countries. Treatment certificates are strongly recommended for all EU-bound shipments.

### United States

The US requires ISPM 15-compliant pallets for all wooden packaging. Both HT and MB are technically accepted, but HT is recommended. US Customs and Border Protection (CBP) conducts risk-based inspections and can impose penalties for repeated non-compliance from the same origin.

### Australia and New Zealand

Australia has some of the world's strictest biosecurity controls. All wooden packaging must be ISPM 15 compliant, and the Australian Department of Agriculture inspects a high percentage of incoming shipments. Non-compliant pallets are treated or destroyed at the importer's expense — there is no option to return them.

### Middle East (UAE, Saudi Arabia, Qatar)

All GCC countries require ISPM 15-compliant pallets. With Sri Lanka's significant tea, rubber, and coconut exports to the region, compliance is essential. The UAE has increased inspection capacity at Jebel Ali and other major ports.

### China and Japan

Both countries enforce ISPM 15 strictly. Japan in particular has very low tolerance for non-compliance and may quarantine entire containers if a single pallet is found to be non-compliant.

## Common Compliance Mistakes Sri Lankan Exporters Make

### Using pallets from unregistered suppliers

Some exporters purchase pallets from small workshops or informal suppliers who are not NPQS-registered. These pallets may look treated but do not carry a valid IPPC stamp — and are therefore non-compliant regardless of what treatment was actually applied.

### Reusing old or damaged pallets

Pallets that have been repaired, modified, or had components replaced after treatment must be re-treated and re-stamped. Using a repaired pallet with the original stamp is a compliance violation.

### Assuming the freight forwarder handles compliance

The responsibility for pallet compliance lies with the exporter, not the freight forwarder. Most freight forwarders do not inspect pallets — they assume the exporter has sourced compliant packaging. If a shipment is rejected at the destination, the cost falls on the exporter.

### Not keeping treatment certificates

Some exporters discard or do not request treatment certificates. When a customs authority asks for documentation, the absence of a certificate can trigger a full inspection — causing delays even when the pallets are actually compliant.

## How to Ensure Full Compliance

- Source pallets only from NPQS-registered manufacturers
- Confirm every pallet carries a legible IPPC stamp with LK, producer code, and HT
- Request and file a heat treatment certificate with every order
- Inspect pallets before loading — check for bark, damaged stamps, and repairs
- Use heat treatment (HT) exclusively — avoid MB-treated pallets for any market
- Keep records of your pallet supplier's NPQS registration number

## CeyPall: Fully Compliant, Every Pallet

CeyPall (Pvt) Ltd is registered with the National Plant Quarantine Service of Sri Lanka as an approved ISPM 15 heat treatment provider. Every pallet we manufacture is heat treated to 56°C core temperature for 30 minutes, IPPC-stamped with our registered producer code, supplied with an official treatment certificate, and manufactured from locally sourced rubber wood and Lunumidella.

We supply exporters across every sector in Sri Lanka — tea, apparel, rubber, coconut, electronics, and industrial goods — with island-wide delivery and standard or custom pallet sizes.

## Frequently asked questions

### Who regulates ISPM 15 in Sri Lanka?

The National Plant Quarantine Service (NPQS) under the Department of Agriculture. It registers and audits heat treatment providers and issues IPPC producer codes.

### How much bark is allowed on an ISPM 15 pallet?

Treated wood must be bark-free, except for small pieces less than 3 cm wide (regardless of length) or less than 50 cm² in total area.

### Does a repaired pallet need to be re-treated?

Yes. A pallet that has been repaired, modified or had components replaced after treatment must be re-treated and re-stamped. Using it with the original stamp is a compliance violation.

### Is the exporter or the freight forwarder responsible for pallet compliance?

The exporter. Most freight forwarders do not inspect pallets, and if a shipment is rejected the cost falls on the exporter.
    `,
    faqs: [
      {
        question: "Who regulates ISPM 15 in Sri Lanka?",
        answer:
          "The National Plant Quarantine Service (NPQS) under the Department of Agriculture. It registers and audits heat treatment providers and issues IPPC producer codes.",
      },
      {
        question: "How much bark is allowed on an ISPM 15 pallet?",
        answer:
          "Treated wood must be bark-free, except for small pieces less than 3 cm wide (regardless of length) or less than 50 cm² in total area.",
      },
      {
        question: "Does a repaired pallet need to be re-treated?",
        answer:
          "Yes. A pallet that has been repaired, modified or had components replaced after treatment must be re-treated and re-stamped. Using it with the original stamp is a compliance violation.",
      },
      {
        question: "Is the exporter or the freight forwarder responsible for pallet compliance?",
        answer:
          "The exporter. Most freight forwarders do not inspect pallets, and if a shipment is rejected the cost falls on the exporter.",
      },
    ],
  },
  {
    slug: "pallet-moisture-content-guide-exporters",
    title: "Pallet Moisture Content: Why It Matters and How to Check It",
    date: "2026-07-03",
    description:
      "High moisture in pallet wood can damage cargo in ocean transit. How moisture content affects your shipment, what levels are safe, and how to measure it before loading.",
    content: `
Pallet moisture content (MC) should be below 15% for export shipments. Wood above 19% MC can release enough moisture inside a sealed shipping container to cause condensation, mould growth, and cargo damage — a problem known as "container rain" that costs exporters thousands of dollars per incident.

If you export goods from Sri Lanka on wooden pallets, the moisture content of the pallet wood is one of the most overlooked risks to your cargo. Here is a practical guide to understanding, measuring, and managing pallet moisture content.

## What is Moisture Content?

Moisture content (MC) is the percentage of water present in wood, expressed as a ratio of the weight of water to the weight of the dry wood. It is calculated using the formula:

**MC% = ((Wet Weight - Dry Weight) / Dry Weight) x 100**

Freshly sawn timber in Sri Lanka typically has a moisture content of 40-80%, depending on the species and season. For export pallets, this must be reduced to below 15% through kiln drying.

## Why Does Pallet Moisture Matter for Exporters?

### Container Rain

When a sealed shipping container travels from a tropical climate (Sri Lanka) to a colder destination (Europe, Japan, Russia), the temperature inside the container drops. If the pallet wood has high moisture content, the wood releases moisture as the temperature falls. This moisture condenses on the container ceiling and walls, then drips onto your cargo.

This phenomenon — known as "container rain" or "container sweat" — can cause:

- Mould growth on cartons, packaging, and products
- Water staining and packaging damage
- Corrosion of metal components
- Clumping and degradation of hygroscopic products (tea, spices, desiccated coconut)
- Complete rejection of the shipment by the buyer

### Product-Specific Risks

Different export products have different sensitivities to pallet moisture:

- **Tea and spices**: Extremely sensitive. These hygroscopic products absorb moisture from their surroundings, causing flavour loss, clumping, and mould
- **Apparel and textiles**: Moisture causes mildew, staining, and odour that renders garments unsaleable
- **Electronics**: Condensation can cause short circuits and corrosion
- **Coconut products**: Desiccated coconut and coconut milk powder absorb moisture readily
- **Rubber**: Less moisture-sensitive but high-MC pallets can still cause mould on packaging

For industry-specific guidance, see our pages on [pallets for tea export](/pallets-for-tea-export), [pallets for spice export](/pallets-for-spice-export), and [pallets for coconut export](/pallets-for-coconut-export).

## What MC Level is Safe for Export?

The widely accepted maximum moisture content for export pallets is **15%**. Some destinations and products require even lower levels:

- **General export**: Below 15% MC
- **EU food-contact products**: Below 12% recommended
- **Hygroscopic cargo (tea, spices)**: Below 12% MC preferred
- **Electronics**: Below 12% MC recommended

CeyPall kiln-dries all export pallets to below 15% MC as standard. For moisture-sensitive cargo, we can target lower MC levels on request.

## How to Measure Pallet Moisture Content

### Pin-Type Moisture Meters

Two metal pins are inserted into the wood surface. The meter measures electrical resistance between the pins — higher moisture means lower resistance. Pin meters are accurate, affordable, and give instant readings.

**How to use**: Insert pins along the grain, at least 25mm from any edge. Take readings at multiple points on the pallet and average them.

### Pinless (Capacitance) Moisture Meters

A flat sensor pad is pressed against the wood surface. The meter measures changes in an electromagnetic field caused by moisture. Pinless meters are faster and do not leave holes in the wood, but can be affected by surface moisture.

### Oven-Dry Method

The most accurate method. A wood sample is weighed, dried in an oven at 103°C until the weight stabilises, then reweighed. The moisture content is calculated from the weight difference. This method is used for calibration but is too slow for routine checks.

Use our free [Moisture Content Calculator](/moisture-content-calculator) to calculate MC from weight measurements or convert between meter readings and actual moisture content.

## When to Check Moisture Content

- **Before accepting delivery**: Check a sample of pallets from each batch when they arrive at your facility
- **Before loading**: If pallets have been stored in an open or humid environment, re-check before container stuffing
- **After rain exposure**: If pallets have been left outside and exposed to rain, they must be re-dried before use

## How CeyPall Controls Moisture Content

All CeyPall pallets go through our kiln-drying process, which reduces moisture content to below 15%. The heat treatment required for ISPM 15 compliance (56°C core temperature for 30 minutes) is carried out simultaneously with kiln drying, ensuring both phytosanitary compliance and low moisture content in a single process.

We use calibrated moisture meters to verify MC levels before pallets leave our facility. If you have specific MC requirements for your cargo, contact us to discuss your needs.

## Frequently asked questions

### What moisture content should export pallets have?

Below 15%. For moisture-sensitive cargo such as tea, spices, electronics and EU food-contact products, below 12% is recommended.

### What is container rain?

When a sealed container travels from tropical Sri Lanka to a colder destination, moisture released from high-moisture pallet wood condenses on the container walls and ceiling and drips onto the cargo, causing mould, staining and corrosion.

### How do I measure pallet moisture content?

Use a pin-type or pinless moisture meter and average readings from several points. The oven-dry method is the most accurate but is too slow for routine checks.
    `,
    faqs: [
      {
        question: "What moisture content should export pallets have?",
        answer:
          "Below 15%. For moisture-sensitive cargo such as tea, spices, electronics and EU food-contact products, below 12% is recommended.",
      },
      {
        question: "What is container rain?",
        answer:
          "When a sealed container travels from tropical Sri Lanka to a colder destination, moisture released from high-moisture pallet wood condenses on the container walls and ceiling and drips onto the cargo, causing mould, staining and corrosion.",
      },
      {
        question: "How do I measure pallet moisture content?",
        answer:
          "Use a pin-type or pinless moisture meter and average readings from several points. The oven-dry method is the most accurate but is too slow for routine checks.",
      },
    ],
  },
  {
    slug: "pallet-storage-handling-best-practices",
    title: "How to Store and Handle Wooden Pallets: Best Practices for Exporters",
    seoTitle: "How to Store and Handle Wooden Pallets",
    date: "2026-07-03",
    description:
      "Proper storage protects ISPM 15 compliance and prevents moisture damage. How to store, handle, and inspect wooden pallets before loading your export shipment.",
    content: `
Wooden export pallets should be stored under cover on a dry, level surface, elevated off the ground, and away from direct contact with untreated timber. Improper storage can increase moisture content above safe export levels and compromise ISPM 15 compliance — turning a compliant pallet into a compliance risk before it reaches the container.

You have invested in ISPM 15-certified, IPPC-stamped pallets. But how you store and handle them between delivery and container loading can make or break their effectiveness. Here are the best practices every Sri Lankan exporter should follow.

## Why Storage Matters

### Moisture Re-Absorption

Kiln-dried pallets delivered at below 15% moisture content will absorb moisture from their environment if stored improperly. In Sri Lanka's tropical climate — with humidity regularly exceeding 80% — an uncovered pallet can absorb enough moisture in 1-2 weeks to exceed safe export levels.

This is especially critical for exporters shipping [tea](/pallets-for-tea-export), [spices and cinnamon](/pallets-for-spice-export), and [coconut products](/pallets-for-coconut-export) — all hygroscopic products that are damaged by pallet moisture.

### IPPC Stamp Damage

The IPPC stamp is your proof of ISPM 15 compliance. If pallets are dragged across rough surfaces, stacked carelessly, or exposed to prolonged rain, the stamp can become illegible. An illegible stamp is treated the same as no stamp at all by customs authorities.

### Pest Re-Infestation

Heat-treated pallets are pest-free when they leave the treatment facility. But if stored in contact with untreated timber, soil, or vegetation, they can be re-infested — and a re-infested pallet may be rejected at the destination port even if it carries a valid IPPC stamp.

## Storage Best Practices

### 1. Store Under Cover

Always store pallets under a roof or tarpaulin. Direct rain exposure will rapidly increase moisture content and can cause mould growth within days. Even heavy dew in coastal areas can be problematic over time.

If covered storage is not available, use heavy-duty tarpaulins secured against wind. Ensure air circulation underneath the cover to prevent condensation.

### 2. Elevate Off the Ground

Never place pallets directly on bare ground, soil, or grass. Ground moisture wicks upward into the bottom boards. Use concrete flooring, a gravel bed, or place pallets on bearers to keep them elevated.

### 3. Allow Air Circulation

Stack pallets with uniform spacing to allow air movement between layers. Tight stacking in humid conditions creates micro-climates where moisture accumulates and mould thrives.

Maximum recommended stack height is 15 pallets for standard construction.

### 4. Separate from Untreated Timber

Do not store ISPM 15-treated pallets alongside untreated timber, raw logs, or wood waste. Untreated wood can harbour pests that migrate to treated pallets, compromising their compliance status.

### 5. First-In, First-Out

Use older pallets first. The longer a pallet sits in storage — especially in humid conditions — the more moisture it absorbs. A first-in, first-out rotation ensures pallets are used while their moisture content is still within specification.

## Pre-Loading Inspection Checklist

Before loading pallets into a container, check each one for:

- **IPPC stamp visible and legible** on at least two sides
- **No visible mould** on any surface (white, green, or black spots)
- **No bark present** (ISPM 15 requires bark-free timber with limited exceptions)
- **No structural damage** — cracked boards, broken blocks, protruding nails
- **No signs of pest activity** — bore holes, frass (sawdust from boring insects), live insects
- **Moisture content below 15%** — use a pin-type moisture meter if available

If any pallet fails these checks, do not use it for export. Replace it with a compliant pallet.

Use our [Moisture Content Calculator](/moisture-content-calculator) to verify MC levels from meter readings or weight measurements.

## Handling Best Practices

### Forklift Operation

- Enter fork pockets squarely — angled entry can crack deck boards and damage blocks
- Lift pallets fully before moving — dragging pallets across rough surfaces damages the stamp and bottom boards
- Do not push pallets with the forklift blade — this splits and cracks the leading edge

### Loading into Containers

- Inspect the container floor for moisture, debris, or damage before loading
- Place pallets flat — do not angle or force pallets into position
- Ensure pallets are seated squarely against each other with minimal gaps
- Use dunnage or airbags to prevent shifting during transit
- For container loading optimisation, use our [Container Pallet Calculator](/container-pallet-calculator)

## What to Do If Pallets Get Wet

If pallets are exposed to rain or flooding:

1. Move them to a dry, covered area immediately
2. Separate wet pallets from dry stock
3. Allow them to air-dry with good ventilation for 3-5 days
4. Re-check moisture content with a meter before use
5. If MC is above 15%, do not use for export — contact your pallet supplier for replacements

## CeyPall Delivery and Storage Support

CeyPall delivers pallets on a scheduled basis aligned with your container stuffing schedule, minimising storage time at your facility. For clients with limited covered storage, we can arrange just-in-time delivery within 3-5 working days of your loading date.

All pallets are delivered at below 15% MC and are stored in our covered facility until dispatch. Contact us to set up a recurring delivery schedule that matches your export cycle.

## Frequently asked questions

### How should wooden export pallets be stored?

Under cover, on a dry, level surface, raised off the ground, with air circulation between stacks, and away from untreated timber. Use oldest stock first.

### How quickly can stored pallets absorb moisture in Sri Lanka?

With humidity regularly above 80%, an uncovered pallet can absorb enough moisture in 1–2 weeks to exceed safe export levels.

### What should I do if pallets get wet?

Move them to a dry covered area, separate them from dry stock, air-dry them for 3–5 days, and re-check moisture before use. If moisture content is still above 15%, do not use them for export.

### How high can wooden pallets be stacked in storage?

The recommended maximum stack height is 15 pallets for standard construction.
    `,
    faqs: [
      {
        question: "How should wooden export pallets be stored?",
        answer:
          "Under cover, on a dry, level surface, raised off the ground, with air circulation between stacks, and away from untreated timber. Use oldest stock first.",
      },
      {
        question: "How quickly can stored pallets absorb moisture in Sri Lanka?",
        answer:
          "With humidity regularly above 80%, an uncovered pallet can absorb enough moisture in 1–2 weeks to exceed safe export levels.",
      },
      {
        question: "What should I do if pallets get wet?",
        answer:
          "Move them to a dry covered area, separate them from dry stock, air-dry them for 3–5 days, and re-check moisture before use. If moisture content is still above 15%, do not use them for export.",
      },
      {
        question: "How high can wooden pallets be stacked in storage?",
        answer:
          "The recommended maximum stack height is 15 pallets for standard construction.",
      },
    ],
  },
  {
    slug: "how-to-store-heat-treated-export-pallets",
    title: "How to Store Heat-Treated (ISPM 15) Export Pallets",
    seoTitle: "How to Store Heat-Treated ISPM 15 Pallets — 6 Rules",
    date: "2026-07-29",
    description:
      "6 rules for storing ISPM 15 heat-treated pallets so they stay export-compliant: under cover, off the ground, dry, ventilated, away from raw timber, stamp protected.",
    content: `
To keep ISPM 15 heat-treated pallets export-compliant, store them under cover, off the ground, and physically separated from raw timber, bark and sawdust. Keep them dry and ventilated, stack them squarely, rotate stock oldest-first, and protect the IPPC mark from damage — so each pallet ships in the pest-free, dry, correctly-marked condition it left the kiln in.

When you buy ISPM 15 heat-treated pallets for an export shipment, you're paying for one thing above all: a pallet that will clear quarantine at the destination port. What many exporters don't realise is that the compliance you buy on the day of treatment can be lost in your own yard before the container is ever sealed.

Heat treatment kills the pests present in the wood at the moment of treatment. It does not make the timber permanently immune. Store treated pallets carelessly — next to raw timber, out in the rain, or in a damp corner for weeks — and they can be re-infested, grow mould, or have their certification mark damaged. Any of those can mean rejection, fumigation, or a returned shipment at the other end, no matter what mark the pallet carries.

Here's how to store heat-treated export pallets so the compliance you paid for is still intact when they ship.

## Why storage matters after heat treatment

To meet the ISPM 15 standard, wood is heated until its core reaches at least 56°C for 30 continuous minutes — the process CeyPall applies and certifies on every export pallet. That heat treatment is a snapshot in time: it eliminates borers, termites and other pests that are in the wood right then.

After that, the wood is ordinary timber again — vulnerable to the same moisture and the same insects as any other piece of wood. In Sri Lanka's climate, where termite and powderpost beetle pressure is high all year, a treated pallet left in the wrong conditions can pick up a fresh infestation within weeks. Quarantine officers at the destination inspect what arrives, not what left the kiln. So storage isn't housekeeping — it's the final step in staying compliant.

## Keep treated pallets away from re-infestation

This is the single most important rule, and it's mostly about separation and cleanliness:

- **Separate treated from untreated.** Keep finished, marked pallets physically apart from raw timber, green offcuts, bark and sawdust — these are the main sources of re-infestation.
- **Store enclosed or under cover.** A roofed, enclosed space away from live trees, vegetation and debris sharply reduces exposure to termites and borers.
- **Keep pallets off the ground.** Direct soil contact is an open door for termites and moisture. Store on dunnage, concrete or racking.
- **Watch for the warning signs.** Fine powder (frass), small round exit holes, or mud tubes mean live pests. Set that stock aside and don't ship it.

## Protect them from moisture

Heat-treated pallets leave the kiln dry. Holding that low moisture content keeps them light, strong and free of mould and blue-stain — the grey and blue discoloration that often gets a shipment rejected on appearance alone, even when the wood is perfectly sound.

- Store under a roof or weatherproof cover; rain and ground damp drive moisture back into the wood.
- Elevate stacks so ground moisture can't wick up into the bottom pallets.
- Leave space for air to move between and around stacks.
- If you wrap pallets for storage, wrap them dry — sealing damp wood under plastic traps condensation and invites mould.

For more on why moisture matters in transit, see our guide to [pallet moisture content](/blog/pallet-moisture-content-guide-exporters).

## Stack and rotate correctly

- Stack on a firm, level base so loads don't lean or settle unevenly.
- Keep stacks square and plumb — leaning stacks are both a topple hazard and a way to crush the pallets at the bottom.
- Don't over-stack; cap the height so base pallets aren't damaged.
- Rotate stock first-in, first-out. The longer a treated pallet sits, the more chance it has to weather or pick up pests, so ship the oldest stock first.

## Protect the ISPM 15 mark

The IPPC mark is what customs and quarantine authorities actually read. If it's painted over, gouged, or worn away, the pallet can be treated as non-compliant even though it was correctly heat-treated. A valid mark carries the IPPC wheat symbol, the country code LK for Sri Lanka, the manufacturer's registered facility number, and the treatment code HT.

Handle marked pallets so the stamp stays clean and legible, and don't sticker or paint across the marked faces. Our guide on [how to read the IPPC stamp](/blog/how-to-read-ippc-stamp) explains what each element means.

## Don't forget fire safety

Idle wooden pallets are a well-known fire hazard — the gaps between boards let a fire spread fast, and plastic wrap adds fuel. Keep stored pallets away from ignition sources and electrical equipment, maintain clear separation from buildings and other goods, and don't let outdoor piles grow too large.

## Your quick storage checklist

- ✅ Treated pallets kept separate from raw timber and wood waste
- ✅ Stored under cover, off the ground, with airflow around stacks
- ✅ Kept dry — no rain exposure, no damp wrapping
- ✅ Stacked square and within a safe height
- ✅ Oldest stock shipped first (FIFO)
- ✅ IPPC / ISPM 15 mark clean and legible
- ✅ Yard clear of debris, standing water and vegetation
- ✅ Idle stacks clear of fire and ignition risks

## Frequently asked questions

### Does heat treatment make pallets permanently pest-free?

No. Heat treatment eliminates the pests present at the time of treatment, but the wood can be re-infested afterwards if it's stored near untreated timber or in poor conditions. Correct storage is what keeps a treated pallet compliant until it ships.

### Can heat-treated pallets be stored outside?

It's best avoided. If pallets must sit outside, treat it as short-term staging only — tarp or shade them, keep them elevated, and move them under cover as soon as possible. Prolonged sun and rain cause warping, checking and surface degradation.

### How long can you store ISPM 15 pallets before shipping?

There's no fixed expiry on the treatment itself, but the longer pallets sit, the greater the risk of moisture uptake or re-infestation. Store them well, rotate oldest-first, and inspect before dispatch rather than assuming stored stock is still fine.

### What happens if the ISPM 15 mark is damaged or unreadable?

A pallet with an illegible or defaced mark may be treated as non-compliant at the destination, even if it was correctly treated. Protect the marked faces during handling and storage.

### Do heat-treated pallets need to be kept separate from regular timber?

Yes. Keeping treated, marked pallets physically separated from raw timber, offcuts, bark and sawdust is the most effective way to prevent re-infestation before shipping.

## Export pallets that arrive compliant

CeyPall manufactures ISPM 15 / IPPC certified [heat-treated pallets](/heat-treated-pallets) for exporters across Sri Lanka, treated and marked to clear quarantine at destination. Trusted by exporters including Akbar Brothers, Hemas Manufacturing and De La Rue, we can advise on the right pallet spec — and the right handling — for your market.

Talk to us about your export pallet requirements: [Contact us](/contact) or call +94 714 711 417.
    `,
    faqs: [
      {
        question: "Does heat treatment make pallets permanently pest-free?",
        answer:
          "No. Heat treatment eliminates the pests present at the time of treatment, but the wood can be re-infested afterwards if stored near untreated timber or in poor conditions. Correct storage keeps a treated pallet compliant until it ships.",
      },
      {
        question: "Can heat-treated pallets be stored outside?",
        answer:
          "It is best avoided. If pallets must sit outside, treat it as short-term staging only: tarp or shade them, keep them elevated, and move them under cover as soon as possible, as prolonged sun and rain cause warping and surface degradation.",
      },
      {
        question: "How long can you store ISPM 15 pallets before shipping?",
        answer:
          "There is no fixed expiry on the treatment itself, but the longer pallets sit, the greater the risk of moisture uptake or re-infestation. Store them well, rotate oldest-first, and inspect before dispatch.",
      },
      {
        question: "What happens if the ISPM 15 mark is damaged or unreadable?",
        answer:
          "A pallet with an illegible or defaced mark may be treated as non-compliant at the destination, even if it was correctly treated. Protect the marked faces during handling and storage.",
      },
      {
        question: "Do heat-treated pallets need to be kept separate from regular timber?",
        answer:
          "Yes. Keeping treated, marked pallets physically separated from raw timber, offcuts, bark and sawdust is the most effective way to prevent re-infestation before shipping.",
      },
    ],
  },
  {
    slug: "two-way-vs-four-way-pallets",
    title: "Two-Way vs Four-Way Pallets: Which One Should You Buy?",
    seoTitle: "Two-Way vs Four-Way Pallets — Which to Choose",
    date: "2026-08-20",
    description:
      "Two-way pallets are stiffer under heavy static loads; four-way pallets give handling flexibility. Here's how to pick — and where each one fails.",
    content: `
A two-way pallet accepts forklift entry on two opposite sides. A four-way pallet accepts entry on all four. The choice affects handling speed, load-bearing behaviour and cost — and it is one of the first questions we ask when quoting a new specification.

## The physical difference

A two-way pallet uses continuous stringers running the length of the pallet, so the forklift can only enter from the two open ends. Because the stringers are continuous, the pallet is stiff along its length — it resists sag under heavy static loads better than a comparable four-way build.

A four-way pallet notches the stringers (or replaces them with blocks) so the forklift can enter from any side. The notches or block arrangement reduce longitudinal stiffness slightly, but the pallet is far more flexible to handle — especially in tight warehouses where the pallet cannot always be approached from the "correct" side.

## When to choose two-way

- **Heavy static loads.** Machinery, dense drums, castings — continuous stringers carry the weight without deflection.
- **Cost-sensitive orders.** Two-way is typically cheaper per unit because the framing is simpler.
- **Predictable handling.** Warehouses and factories where the pallet always approaches the forklift from the same axis.

## When to choose four-way

- **High-turnover warehousing.** Handling speed matters more than cost per pallet — the forklift picks up from whichever side is nearest.
- **Racking.** Racking usually requires entry from a specific side; four-way makes it easier for the operator to load without repositioning.
- **Export container loading.** Loading a 20ft or 40ft container is faster when the pallet can be nudged from either axis.

## Common mistakes

- **Choosing two-way to save money on a racking application.** The saving evaporates when the operator has to reorient every pallet.
- **Choosing four-way for very heavy static loads without reinforcing the stringers.** The notches reduce stiffness — CeyPall compensates with thicker stringers or block framing.
- **Ignoring the destination warehouse.** If your customer's warehouse only handles four-way, sending two-way pallets will trigger a rejection.

## What CeyPall recommends

For most Sri Lankan exporters, **four-way entry is the safer default** — it works in more warehouses, loads faster into containers, and is preferred by most destination customers. Choose two-way when the load is heavy and static, when the pallet stays in a controlled environment, or when unit cost is decisive.

Tell us the load, dimensions and destination and we will confirm the right entry type in the quotation.
    `,
    faqs: [
      {
        question: "What is the difference between a two-way and four-way pallet?",
        answer:
          "A two-way pallet accepts forklift entry from two opposite sides only — its stringers run continuously along the length of the pallet. A four-way pallet accepts entry from all four sides, with notched stringers or block framing to allow the extra access.",
      },
      {
        question: "Are four-way pallets weaker than two-way pallets?",
        answer:
          "Slightly, for the same board and stringer specification. The notches or block arrangement in a four-way pallet reduce longitudinal stiffness. In practice CeyPall compensates by increasing stringer size or timber grade — so a well-specified four-way pallet carries the same load as a comparable two-way build.",
      },
      {
        question: "Which is better for exports — two-way or four-way?",
        answer:
          "Four-way is generally better for exports because it loads faster into shipping containers and is preferred by most destination warehouses. Two-way is the better choice only when the cargo is very heavy and static and the destination handling is fully controlled.",
      },
    ],
  },
  {
    slug: "block-pallet-vs-stringer-pallet",
    title: "Block Pallet vs Stringer Pallet: Which Design Is Better?",
    seoTitle: "Block Pallet vs Stringer Pallet — CeyPall Guide",
    date: "2026-08-20",
    description:
      "Block and stringer pallets look similar but handle differently. Here's what changes between them, when each design wins, and what Sri Lankan exporters should ask for.",
    content: `
Wooden pallets are built in one of two structural styles: **block** or **stringer**. Both work; they solve slightly different problems.

## Stringer pallets

A stringer pallet uses three (occasionally more) solid timber runners — the stringers — as its main structural members. Deck boards are nailed across the top and bottom of these stringers. Forklift entry is limited to the two open ends unless the stringers are notched for four-way entry.

**Strengths:**
- Simpler to manufacture, so typically cheaper.
- Stiff along the length because the stringers are continuous.
- Good for heavy static loads.

**Weaknesses:**
- Two-way entry limits handling flexibility.
- Notched (four-way) versions lose some stiffness at the notches.

## Block pallets

A block pallet replaces the stringers with nine solid timber blocks (three across, three long) with unnotched stringer boards or perimeter members connecting them. Forklift entry is available on all four sides by design.

**Strengths:**
- True four-way entry without weakening cuts.
- Consistent load-bearing behaviour on any axis.
- The standard construction for Euro pallets (EPAL 1200 × 800).

**Weaknesses:**
- More timber, more nails, more labour — higher unit cost.
- Slightly heavier for the same footprint.

## Which one should exporters choose?

For Sri Lankan exporters:

- **EU-bound shipments** → block pallet (Euro pallet). Most European warehouses expect it, and racking systems are calibrated to it.
- **General export markets** → stringer or block, both are accepted. Stringer is cheaper; block is more flexible.
- **Very heavy static loads** → stringer with reinforced framing, or a custom block build with thicker perimeter members.
- **Fast-turnover warehousing** → block, for the four-way handling.

## The honest answer

Neither design is "better" in isolation. Stringer pallets are the everyday workhorse of general export cargo; block pallets are the standard for European supply chains and high-turnover warehousing. CeyPall manufactures both and specifies the right one for your application in the quotation.
    `,
    faqs: [
      {
        question: "What is a block pallet?",
        answer:
          "A block pallet is a wooden pallet built with nine solid timber blocks (three by three) as its main structural members, connected by perimeter and internal stringer boards. It allows true four-way forklift entry and is the standard construction for European Euro pallets (EPAL 1200 × 800 mm).",
      },
      {
        question: "What is a stringer pallet?",
        answer:
          "A stringer pallet uses three or more continuous timber runners — the stringers — as its main structural members, with deck boards nailed across the top and bottom. Entry is two-way by default, or four-way if the stringers are notched.",
      },
      {
        question: "Which is stronger — block or stringer?",
        answer:
          "For heavy static loads on a single axis, a stringer pallet with continuous framing is typically stiffer at the same cost. For loads that need four-way handling or true multi-axis strength, a block pallet performs more consistently. CeyPall specifies which to build against your load and application.",
      },
    ],
  },
  {
    slug: "how-many-pallets-fit-in-a-container",
    title: "How Many Pallets Fit in a 20ft or 40ft Container?",
    seoTitle: "How Many Pallets Fit in a Container? 20ft & 40ft",
    date: "2026-08-20",
    lastUpdated: "2026-09-05",
    description:
      "Single-layer pallet counts for standard, Euro and Asia-Pacific sizes in 20ft, 40ft and 40ft high-cube containers — plus what changes when you stack.",
    content: `
The short answer:

- **20ft container** — 9 standard pallets (1200 × 1000 mm) or 11 Euro pallets (1200 × 800 mm) on a single layer.
- **40ft container** — 20 standard pallets or 23 Euro pallets on a single layer. Both figures allow 50 mm loading clearance.
- **40ft high cube** — same floor count, but usually one extra stacked layer.

## Where the numbers come from

Container internal dimensions:

| Container | Length | Width | Height |
|-----------|--------|-------|--------|
| 20ft standard | 5.9 m | 2.35 m | 2.39 m |
| 40ft standard | 12.0 m | 2.35 m | 2.39 m |
| 40ft high cube | 12.0 m | 2.35 m | 2.70 m |

Take 50 mm off the internal length and width for loading clearance, then fit whole pallets into that floor (mixing orientations where it helps). That gives the single-layer count. Dividing floor area by pallet footprint overstates it, because part-pallets don't fit. Try our [container pallet calculator](/container-pallet-calculator) to run your exact size.

## When stacking works

Stacking doubles your pallet count — sometimes. It only works when:

1. **Cargo is stackable.** Crushable cargo (fresh produce in unreinforced cartons, some cushioned goods) cannot support another loaded pallet on top.
2. **Cargo height leaves room.** A stack of two pallets plus dunnage clearance must fit under the container ceiling. A 40ft high cube gains 30 cm — the difference between one and two layers for many loads.
3. **Weight allows.** The container weight limit still applies. Two layers of dense cargo often hits the axle limit before the cube limit.

## Choosing the right pallet size for the destination

| Destination | Standard pallet |
|-------------|-----------------|
| Europe | 1200 × 800 mm (Euro / EPAL) |
| North America | 1219 × 1016 mm (48" × 40") |
| Asia-Pacific | 1100 × 1100 mm |
| General export | 1200 × 1000 mm |

If your carton footprint wastes deck space on a standard pallet, a **custom size** built to your carton often pays for itself in container utilisation over even a few shipments — see the CeyPall [custom pallets](/custom-wooden-pallets-sri-lanka) page.

## What we tell exporters

The container calculator gives you the mathematical answer. The real answer includes cargo shape, weight, stackability and destination expectations. Send us your loading list and we will recommend the best pallet size and layout for the actual container.
    `,
    faqs: [
      {
        question: "How many pallets fit in a 20ft container?",
        answer:
          "A standard 20ft container fits 9 standard export pallets (1200 × 1000 mm) or 11 Euro pallets (1200 × 800 mm) on a single layer. Stacking a second layer roughly doubles these figures where cargo height and weight allow.",
      },
      {
        question: "How many pallets fit in a 40ft container?",
        answer:
          "A standard 40ft container fits 20 standard export pallets or 23 Euro pallets on a single layer. A 40ft high cube container has the same floor area but around 30 cm more internal height, which often accommodates an additional stacked layer.",
      },
      {
        question: "Which pallet size gives the best container utilisation?",
        answer:
          "For European destinations, 1200 × 800 Euro pallets fit tightly and give the highest single-layer count. For general export, 1200 × 1000 mm is the standard. If your cargo carton is an unusual size, a custom pallet built to the carton footprint often improves utilisation more than any standard size.",
      },
    ],
  },
  {
    slug: "can-heat-treated-pallets-be-stored-outside",
    title: "Can Heat-Treated Pallets Be Stored Outside? (Complete Guide)",
    seoTitle: "Can Heat-Treated Pallets Be Stored Outside?",
    date: "2026-08-18",
    description:
      "Short answer: no — ISPM 15 heat-treated pallets should not be stored uncovered outdoors. Here is why, how long is safe, and what happens to compliance if you do.",
    content: `
Heat-treated (ISPM 15) pallets should **not** be stored outdoors uncovered. Heat treatment kills existing pests but does not seal the wood — pallets left in the open re-absorb moisture within days in humid climates, can be re-infested by insects laying eggs in the timber, and risk having their IPPC stamp become illegible from rain and UV exposure. All three outcomes can turn a compliant pallet into a non-compliant one before it reaches the container.

If you have just taken delivery of ISPM 15 heat-treated pallets and you are wondering whether it is fine to leave them stacked in the yard until your container date, this guide answers exactly what happens if you do — and how long is actually safe.

## Why heat treatment does not make pallets weather-proof

Heat treatment under ISPM 15 raises the core temperature of the wood to 56 °C for at least 30 minutes. That kills the wood-boring insects and larvae the standard is designed to control. It does **not**:

- Seal the wood against moisture
- Impregnate the timber with any long-term preservative
- Make the pallet immune to re-infestation
- Make the IPPC stamp waterproof or UV-proof

A heat-treated pallet stored outside is, structurally, the same as any other kiln-dried softwood pallet exposed to the weather.

## What actually goes wrong when you store HT pallets outside

### 1. Moisture re-absorption within days

Kiln-dried pallets leave a compliant facility at below 15 % moisture content (MC). In Sri Lanka's monsoon climate — with humidity regularly above 80 % — an uncovered pallet can climb back above 19 % MC in **less than a week**. Above 19 % MC, wood releases enough moisture inside a sealed shipping container to cause condensation on the container ceiling and drip onto your cargo — a problem known as *container rain*.

For hygroscopic cargo such as [tea](/pallets-for-tea-export), [spices](/pallets-for-spice-export) and [coconut](/pallets-for-coconut-export), that condensation causes mould, clumping and outright rejection at the destination.

### 2. Re-infestation by fresh insects

Heat treatment kills what was in the wood at the moment of treatment. It does nothing to stop a fresh insect landing on the pallet three weeks later and laying eggs. Customs authorities inspect for **live pests**, not treatment history — a re-infested pallet is a non-compliant pallet, even with a valid IPPC stamp.

### 3. IPPC stamp damage

The IPPC mark is your only proof of ISPM 15 compliance. Prolonged sun, rain and rough handling can fade or blur the burned or branded stamp until it is unreadable. **An illegible IPPC stamp is treated as no stamp at all** by customs officers in the EU, US, UK, Australia and every other ISPM 15 market. That means quarantine, re-treatment at the importer's expense, or destruction of the packaging.

### 4. Timber staining and mould

Beyond compliance, wet pallets go grey, grow surface mould and can transfer stains to the cartons stacked on them — a cosmetic problem that damages buyer relationships even when the goods themselves are fine.

## How long is it "safe" to leave heat-treated pallets outside?

There is no compliance grace period written into ISPM 15 — the standard cares about the pallet's condition **at the moment of export**, not the day it was treated. In practical terms:

| Storage condition | Typical safe window before compliance risk |
|---|---|
| Fully enclosed warehouse, off the ground | Weeks to months |
| Under a roof, three sides open, off the ground | Around 2–4 weeks in dry weather; days in monsoon |
| Tarped stack in the open yard | 3–7 days at most |
| Uncovered, direct rain and sun | Compliance risk from day 1 |

If pallets have sat uncovered through even one heavy monsoon downpour, do not assume they are still export-ready. Check the moisture content and inspect the stamps before loading.

## The correct way to store heat-treated pallets

1. **Under cover** — a roofed shed or warehouse is the baseline. A tarp is a temporary measure, not storage.
2. **Off the ground** — stack on dunnage or an existing pallet to keep air moving under the bottom deck.
3. **Away from raw timber, bark and sawdust** — physically separate the treated stack from any untreated wood in the same yard to avoid cross-contamination and pest transfer.
4. **Dry, ventilated, out of direct sun** — good airflow keeps MC stable; direct sun degrades the IPPC stamp.
5. **Rotate stock oldest-first** — the pallet that has been in storage longest ships next.
6. **Inspect before loading** — check the IPPC mark is legible on at least two opposite sides, and spot-check moisture content on a sample from each batch.

For more detail on storage protocols, see our full guide on [pallet storage & handling best practices](/blog/pallet-storage-handling-best-practices).

## What to do if pallets have already been left outside

- **Check the moisture content** with a pin-type meter (or use the [free moisture calculator](/moisture-content-calculator)). If any pallet in the batch reads over 15 % MC, re-dry before use.
- **Inspect every IPPC stamp**. If the mark is faded, blurred or incomplete, do not use that pallet for an export shipment.
- **Look for live insects** — fresh sawdust, exit holes or larvae on the wood surface all mean the pallet has been re-infested and must be re-treated.
- **If in doubt, contact your supplier**. A reputable NPQS-registered manufacturer can re-inspect, re-treat and re-stamp pallets that are borderline — always cheaper than a rejected shipment.

## The bottom line

Heat treatment is a one-time event, not a permanent property. ISPM 15 compliance depends on the pallet's condition on the day it enters the container — not the day it was treated. Store heat-treated pallets under cover, off the ground, and away from raw timber. If they have been in the open through monsoon rain, re-check moisture and stamps before you ship.

CeyPall (Pvt) Ltd manufactures NPQS-registered ISPM 15 heat-treated pallets in Kochchikade, with island-wide delivery and treatment certificates issued for every batch. If you need advice on storing an existing stack or a re-inspection, contact us before your next container date.
    `,
    faqs: [
      {
        question: "Can I store ISPM 15 heat-treated pallets outside?",
        answer:
          "No, not uncovered. Heat treatment kills existing pests but does not seal the wood — pallets left in the open re-absorb moisture within days in humid climates, can be re-infested by insects, and risk having their IPPC stamp become illegible from rain and UV. Store heat-treated pallets under cover, off the ground, and away from raw timber.",
      },
      {
        question: "How long can heat-treated pallets be stored before they must be re-treated?",
        answer:
          "There is no fixed re-treatment interval under ISPM 15 — the standard cares about the pallet's condition when it ships, not the treatment date. In a dry, covered warehouse a treated pallet stays export-ready for months. Left uncovered in monsoon conditions in Sri Lanka, compliance is at risk from day one.",
      },
      {
        question: "Does rain damage ISPM 15 compliance?",
        answer:
          "Yes, in two ways. First, prolonged rain raises the pallet's moisture content above the 15 % export threshold, causing container-rain damage to cargo. Second, rain and UV can fade or blur the burned IPPC stamp until it is unreadable — and an illegible IPPC mark is treated as no mark at all by customs.",
      },
      {
        question: "Can heat-treated pallets be re-infested by insects after treatment?",
        answer:
          "Yes. Heat treatment only kills insects present at the moment of treatment. A fresh insect landing on the pallet weeks later can lay eggs in the timber. Customs inspects for live pests, so a re-infested pallet is non-compliant regardless of its treatment history — which is why storage under cover, away from raw timber, matters.",
      },
    ],
  },
  {
    slug: "are-all-chep-pallets-heat-treated",
    title: "Are All CHEP Pallets Heat Treated? What Exporters Need to Know",
    seoTitle: "Are All CHEP Pallets Heat Treated?",
    date: "2026-08-19",
    description:
      "Not all CHEP pallets are heat-treated to ISPM 15. Here is which CHEP pallets carry the HT stamp, which ones do not, and what that means for Sri Lankan exporters.",
    content: `
**Most wooden CHEP pallets are heat-treated to ISPM 15 and carry the HT-branded IPPC stamp** — but not every CHEP pallet in circulation is. CHEP also operates a large plastic-pallet pool (which is not subject to ISPM 15 at all) and, in some markets, wooden pallets in its domestic-only pool that are not exported and therefore may not be HT-marked. If you plan to put your goods on a CHEP pallet for an international shipment, always check the pallet itself for a legible IPPC mark ending in **HT** before loading.

CHEP is one of the world's largest pallet pool operators, so a lot of exporters end up using its blue wooden pallets — often on the assumption that "it's CHEP, it must be compliant." That is *usually* true, but not universally. This guide explains exactly how CHEP treats its wooden pool, what to check, and what to do if you receive a pallet without an HT stamp.

## What CHEP actually is

CHEP (a division of Brambles Limited) runs a **pallet-pooling** service: customers rent pallets in and out of a shared pool rather than buying them outright. The pool contains hundreds of millions of pallets globally, in a mix of wood and plastic, in several regional formats — most visibly the blue-painted wooden Euro pallet (1200 × 800 mm) and the blue 1200 × 1000 mm export pallet.

Because CHEP owns the pallets, it also owns the maintenance and treatment programme.

## The ISPM 15 status of CHEP's wooden pool

### CHEP's own compliance position

CHEP publishes that its wooden pallets used for international movements are manufactured and repaired under ISPM 15 heat-treatment programmes registered with the relevant national plant protection authority (in Sri Lanka, the NPQS; in the UK, Forestry Commission; in the US, ALSC). Pallets in that pool carry the burned IPPC mark including the **HT** treatment abbreviation.

In practice this means the great majority of CHEP wooden pallets you will encounter in an export environment **are** heat-treated and IPPC-stamped.

### Where it gets fuzzy

Three things can trip exporters up:

1. **Plastic CHEP pallets are outside ISPM 15 entirely.** ISPM 15 only applies to wooden packaging. If your CHEP pallet is plastic, no HT stamp is needed and none will be present — but that is not a compliance problem. Plastic is exempt.
2. **Domestic-pool wooden pallets in some regions are not always HT-marked.** In markets where CHEP runs separate domestic and export pools, a wooden pallet from a purely domestic rotation might not carry the HT stamp. If that pallet is diverted to an export shipment, it becomes non-compliant.
3. **Repaired components have to be re-treated and re-stamped.** A CHEP wooden pallet whose damaged deck board or block was replaced without the pallet being re-treated is technically non-compliant, regardless of the stamp burned into the original stringer.

The safe rule is: **the stamp on the pallet is the source of truth**, not the brand painted on it.

## How to verify a CHEP pallet is export-compliant

Before you load, look at the actual pallet:

1. **Find the IPPC mark.** On CHEP wooden pallets it is normally burned into at least two opposite stringers.
2. **Confirm all four components are present**: the IPPC wheat-sheaf symbol, the country code (LK, GB, DE, etc.), the producer registration number, and the treatment code — which must read **HT** for it to be accepted in the EU and UK.
3. **Reject anything stamped MB** for EU-bound cargo. Methyl bromide fumigation has not been accepted for wooden packaging entering the EU since 2010.
4. **Reject any pallet with an illegible or damaged stamp**, or one that has been repaired without a fresh HT re-stamp.

For a full walkthrough of what each part of the mark means, see [How to Read the IPPC Stamp on a Wooden Pallet](/blog/how-to-read-ippc-stamp).

## When a CHEP pallet is *not* the right answer

CHEP pooling is convenient, but a hired pallet is not always the best choice for a Sri Lankan exporter:

- If your cargo carton is an unusual size, a standard CHEP pallet may waste 15–25 % of the container floor. A [custom-sized pallet](/custom-wooden-pallets-sri-lanka) built to the carton often more than pays for itself in container utilisation.
- If your buyer is not in a CHEP-participating logistics network, the recovery/return economics of the pool break down.
- If your shipment goes to a destination where CHEP does not operate a pool, the pallet becomes a one-way asset with no rental benefit.

In those cases, buying purpose-built ISPM 15 heat-treated pallets from a local NPQS-registered manufacturer is usually simpler and cheaper per shipment.

## CHEP vs buying your own ISPM 15 pallets

| Aspect | CHEP pooled pallet | Own ISPM 15 pallet |
|---|---|---|
| Ownership | Rented from CHEP pool | Owned by you |
| ISPM 15 compliance | Usually yes (verify HT stamp) | Yes, guaranteed by manufacturer |
| Custom sizing | No — pool sizes only | Yes — built to your carton |
| Best for | Regular EU / US lanes on CHEP-served routes | Custom cargo, non-CHEP destinations, project shipments |
| Per-shipment economics | Rental fees each cycle | One-time cost per pallet |

## Bottom line for Sri Lankan exporters

Most wooden CHEP pallets in an export lane **are** heat-treated to ISPM 15 and carry the HT stamp — but "most" is not the same as "all". Always inspect the actual IPPC mark on the actual pallet before loading, especially if the pallet has been repaired, is from a mixed pool, or is bound for the EU or UK.

If you would rather not gamble on a pool pallet's history, CeyPall (Pvt) Ltd manufactures NPQS-registered ISPM 15 heat-treated pallets in Kochchikade, in every standard international size and to custom dimensions, with a heat-treatment certificate for every batch and island-wide delivery.
    `,
    faqs: [
      {
        question: "Are all CHEP pallets heat treated?",
        answer:
          "Most wooden CHEP pallets used for international export are heat-treated to ISPM 15 and carry the HT-branded IPPC stamp. However, CHEP's plastic pool is outside ISPM 15 entirely, and domestic-pool wooden pallets in some regions may not carry an HT stamp. Always verify the actual IPPC mark on the actual pallet before loading an export shipment.",
      },
      {
        question: "Do CHEP pallets have the IPPC stamp?",
        answer:
          "CHEP's export-pool wooden pallets are IPPC-stamped, typically burned into at least two opposite stringers. The stamp should show the IPPC wheat symbol, a country code (LK, GB, DE, etc.), CHEP's registered producer code, and the treatment abbreviation HT.",
      },
      {
        question: "Can I use a CHEP pallet for a shipment to the EU?",
        answer:
          "Yes — provided the specific pallet carries a legible IPPC mark ending in HT. The EU has not accepted MB-treated wooden packaging since 2010, so if the stamp reads MB or is illegible, the pallet must not be used for an EU-bound shipment.",
      },
      {
        question: "What if the CHEP pallet has been repaired?",
        answer:
          "A CHEP wooden pallet that has had components replaced must be re-treated and re-stamped after the repair to remain ISPM 15 compliant. If a repaired pallet does not carry a fresh HT re-stamp, treat it as non-compliant and do not use it for export.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
