export interface MilestoneImage {
  src: string;
  label: string;
  caption: string;
}

export interface Milestone {
  id: string;
  title: string;
  body: string;
  images?: MilestoneImage[];
}

export interface ProjectMeta {
  role: string;
  platform: string;
  year: string;
  team: string;
  status: string;
  productLink: string;
}

export interface Project {
  slug: string;
  title: string;
  tag: string;
  description: string;
  imgSrc: string;
  overview: string;
  highlights: string[];
  meta: ProjectMeta;
  problem: string;
  solution: string;
  result: string;
  notes: string;
  showcase: string[];
  milestones: Milestone[];
}

export const projects: Project[] = [
  {
    slug: "product-carousel",
    title: "Product Carousel",
    tag: "Web Builder · E-Commerce SaaS",
    description:
      "A dual-mode product carousel editor that lets merchants mix hand-picked SKUs, Smart Rules, and promo countdowns without leaving the live canvas.",
    imgSrc: "/product-carousel/1.webp",
    overview:
      "In Storeberry's web builder, the Product Carousel powers high-traffic storefront moments—flash sales, seasonal drops, and featured collections. Working solo, I redesigned how merchants configure this block so they can switch between manual curation and rule-based automation inside one focused modal, backed by live stock visibility and built-in promo timers.",
    highlights: [
      "Dual-mode workflow unifying Manual Selection and Smart Rules inside one Manage Products modal",
      "Inline stock and availability status surfaced beside each SKU to catch out-of-stock promos early",
      "Category filtering and segmented tabs that move heavy controls out of the narrow editor sidebar",
      "Built-in promotional countdown clock paired directly with carousel display settings",
    ],
    meta: {
      role: "Product Designer",
      platform: "Web",
      year: "2026",
      team: "Solo",
      status: "Live",
      productLink: "https://www.storeberry.ai/",
    },
    problem:
      "Most storefront builders force merchants into a rigid choice. Manual curation gives tight editorial control, yet turns repetitive the moment a sale spans dozens of SKUs or inventory shifts. Rule-based automation saves time, yet feels opaque—risking out-of-stock hero items or off-topic products. Trying to squeeze filters, rules, and promo timers into a narrow sidebar only crowds the canvas.",
    solution:
      "Instead of splitting manual picking and automation into separate blocks, I unified both inside a dedicated Manage Products modal controlled by segmented tabs. Merchants can hand-pick priority SKUs using category filters and inline stock indicators, or switch to Smart Rules to automate what displays based on catalog criteria. Moving deep configuration into the modal freed up the sidebar for lighter layout and countdown clock settings.",
    result:
      "Shipped live on Storeberry in 2026, giving non-technical merchants a single, predictable flow for launching time-sensitive campaigns without jumping between the builder and inventory pages. Beyond the carousel itself, the segmented-tab modal and inline stock pattern became a baseline for keeping other complex editor controls readable.",
    notes:
      "Solo end-to-end design (2026) for Storeberry's web builder. Demo screens use placeholder catalog data from Abcde Limited Store. Product link points to the live Storeberry platform.",
    showcase: [
      "/product-carousel/1.webp",
      "/product-carousel/2.webp",
      "/product-carousel/3.webp",
      "/product-carousel/4.webp",
    ],
    milestones: [
      {
        id: "context",
        title: "Context",
        body: "The Product Carousel is one of the first blocks merchants touch when launching a campaign—a weekend flash sale, a new drop, or a best-seller row. Inside Storeberry's web builder revamp, it served as a test case for making complex merchandising logic approachable for store owners without a technical background.",
        images: [
          {
            src: "/product-carousel/1.webp",
            label: "Component & Countdown Setup",
            caption:
              "The main builder configuration view where merchants set carousel layout options and promotional countdown clocks without digging through nested menus.",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem",
        body: "Merchants kept hitting a trade-off between control and speed. Hand-picking products gave certainty over what appeared on the homepage, yet had to be updated manually every time stock ran dry. Automation cut maintenance, but without live stock cues it felt risky to leave campaigns on autopilot—and packing filters, rules, and timers into a narrow sidebar cluttered the workspace.",
        images: [
          {
            src: "/product-carousel/2.webp",
            label: "Manual Selection inside Manage Products",
            caption:
              "By isolating manual SKU selection inside a dedicated modal with category filters and live stock indicators, merchants can spot unavailable items before publishing a promo.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Design Trade-offs",
        body: "I weighed keeping quick SKU toggles inline inside the sidebar versus isolating product logic in a modal. Inline toggles looked faster on paper, yet broke down once category filtering, inventory badges, and Smart Rules entered the picture. Moving merchandising into a modal traded one extra click for room to breathe—keeping the live storefront canvas visible for layout and timing decisions.",
        images: [],
      },
      {
        id: "final-design",
        title: "Solution",
        body: "The final flow pairs lightweight sidebar settings (including the promo countdown clock) with a Manage Products modal split by segmented tabs: Manual Selection and Smart Rules. Merchants switch between hand-picking hero items and configuring automated criteria in the same frame, with stock health staying visible right at the decision point.",
        images: [
          {
            src: "/product-carousel/3.webp",
            label: "Smart Rules Automation Mode",
            caption:
              "The second tab inside Manage Products lets merchants switch to rule-based automation for rotating collections—reusing the same modal layout so context is never lost.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result",
        body: "Shipped live on Storeberry in 2026, consolidating a fragmented merchandising workflow into one repeatable editor pattern. Rather than inventing a new configuration UI for each storefront block, the segmented-tab modal and inline inventory labels became a shared reference across the builder.",
        images: [
          {
            src: "/product-carousel/4.webp",
            label: "Final Integrated Carousel State",
            caption:
              "The configured carousel previewed back inside the builder, confirming selected SKUs, visual hierarchy, and campaign timing before going live.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Reflection",
        body: "Making complex tools feel calm comes down to placement: keep frequent tweaks lightweight on the sidebar, and give high-stakes choices like stock and automation rules their own focused space. Next, I would tighten edge-case transitions when switching between manual picks and Smart Rules and validate rule readability against larger real-world catalogs.",
        images: [],
      },
    ],
  },
  {
    slug: "image-title-grid",
    title: "Image & Title Grid",
    tag: "Web Builder · E-Commerce SaaS",
    description:
      "A simplified, responsive image-and-title grid block built to help non-technical Hong Kong merchants create polished storefronts without Shopify-level complexity.",
    imgSrc: "/image-title-grid/Button config 1.webp",
    overview:
      "Merchants use image-and-title grids to highlight product categories, brand values, and curated collections—yet platforms like Shopify often bury basic layout choices under dense, developer-oriented settings. Working solo for Storeberry, I designed a straightforward Image & Title Grid block so everyday business owners in Hong Kong can upload media, control row behavior across devices, and configure CTA buttons with confidence, backed by a design-token mapping table for developers.",
    highlights: [
      "Benchmarked against Shopify to strip away bloated theme controls for non-technical HK merchants",
      "Guided media upload flow moving step by step from an empty canvas placeholder to populated grid items",
      "Plain-language Row Behavior (Single Row vs. Multiple Rows) paired with explicit per-breakpoint item counts",
      "Focused Content, Style, and General tabs including CTA states and Save as shared component",
      "Developer design-token mapping table translating Container, Title, Gallery Item, and Button specs into variables",
    ],
    meta: {
      role: "Product Designer",
      platform: "Web",
      year: "2026",
      team: "Solo",
      status: "Live",
      productLink: "https://www.storeberry.ai/",
    },
    problem:
      "While benchmarking Shopify's theme customizer, the gap was obvious: Shopify offers deep power-user flexibility, but buries everyday choices under nested panels and technical jargon. For Storeberry's core audience—small and medium business owners in Hong Kong without a web team—building a simple category grid turned into trial and error, causing awkward mobile wrapping, inconsistent button styling, and slower storefront launches.",
    solution:
      "I trimmed the editor down to plain-language controls grouped across Content, Style, and General tabs. Adding the block shows a clean empty frame paired with a direct upload dropzone and reorderable item list. Row Behavior replaces layout guesswork with a clear Single Row vs. Multiple Rows choice plus per-breakpoint column counts (Mobile, Small Tablet, Tablet, Desktop). CTA configuration stays focused on essentials, and a separate variable token table hands frontend developers unambiguous specs for spacing, radius, ratios, and typography.",
    result:
      "Shipped live on Storeberry in 2026, enabling non-technical merchants to publish editorial-grade category grids that scale cleanly across desktop (6 columns × 1 row), tablet (3 columns × 2 rows), and mobile (2 columns × 3 rows). Engineering gained a direct token mapping table, keeping spacing, typography, and component behavior aligned between Figma and production.",
    notes:
      "Solo end-to-end design (2026) for Storeberry's web builder. All 23 source screens are mapped directly to the design narrative—from builder context and guided upload through row behavior, CTA styling, responsive previews, and developer token handoff.",
    showcase: [
      "/image-title-grid/Button config 1.webp",
      "/image-title-grid/Image Gallery - Variants Size.webp",
      "/image-title-grid/Image upload proccess 1.webp",
      "/image-title-grid/Image upload proccess 2.webp",
      "/image-title-grid/Image upload proccess 3.webp",
      "/image-title-grid/Image upload proccess 4.webp",
      "/image-title-grid/Image upload proccess 5.webp",
      "/image-title-grid/Image upload proccess 6.webp",
      "/image-title-grid/Row Behavior 1.webp",
      "/image-title-grid/Row Behavior 2.webp",
      "/image-title-grid/Row Behavior 3.webp",
      "/image-title-grid/Row Behavior 4.webp",
      "/image-title-grid/Row Behavior 5.webp",
      "/image-title-grid/Row Behavior 6.webp",
      "/image-title-grid/Row Behavior 7.webp",
      "/image-title-grid/Row Behavior 8.webp",
      "/image-title-grid/Row Behavior 9.webp",
      "/image-title-grid/Button config 2.webp",
      "/image-title-grid/component setting.webp",
      "/image-title-grid/Homepage Desktop.webp",
      "/image-title-grid/Homepage Tablet.webp",
      "/image-title-grid/Homepage Mobile.webp",
      "/image-title-grid/Editor UI.webp",
    ],
    milestones: [
      {
        id: "context",
        title: "Context",
        body: "Storeberry serves small and medium business owners in Hong Kong who want a credible storefront without hiring an agency. The Image & Title Grid is one of the first blocks merchants use to organize categories and brand stories—here shown inside the live builder canvas with a CTA button ready to configure.",
        images: [
          {
            src: "/image-title-grid/Button config 1.webp",
            label: "Builder Canvas & Content CTA Controls",
            caption:
              "The 'Our Mission' grid inside Storeberry's editor showing six category cards and a View All button alongside simplified Content-tab controls: Enable Button toggle, 3-way Button Alignment, Label, URL, and Open as new tab.",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem",
        body: "Benchmarking Shopify showed how quickly a simple category grid becomes intimidating when every layout rule is exposed like a developer tool. Non-technical merchants struggled to picture how a single horizontal strip should reflow on tablet and mobile without breaking proportions, turning routine homepage updates into guesswork.",
        images: [
          {
            src: "/image-title-grid/Image Gallery - Variants Size.webp",
            label: "Multi-Viewport Reflow Challenge",
            caption:
              "One block has to stay balanced across three very different screen widths: 6 columns × 1 row on desktop, 3 columns × 2 rows on tablet, and 2 columns × 3 rows on mobile—without forcing merchants to write layout rules.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Benchmarking & Guided Upload Flow",
        body: "Instead of dumping every control open at once, I mapped the exact first-run journey from dropping an empty block onto the canvas to populating it with imagery. Each frame walks non-technical owners through one clear step at a time—removing the blank-canvas hesitation typical of denser builders.",
        images: [
          {
            src: "/image-title-grid/Image upload proccess 1.webp",
            label: "Upload Step 1 — Empty Block State",
            caption:
              "Initial frame right after adding the block: a clean placeholder canvas with collapsed Content accordions (Text, Image, Layout Behavior, Items per row, Button, Alignment) so the sidebar never overwhelms first-time users.",
          },
          {
            src: "/image-title-grid/Image upload proccess 2.webp",
            label: "Upload Step 2 — Media Dropzone",
            caption:
              "Expanding the Image accordion reveals the active item ('Selected Item: Living Room'), a dashed 'Upload your image' dropzone, the Add / Manage Media button, and a clear Remove Item action.",
          },
          {
            src: "/image-title-grid/Image upload proccess 3.webp",
            label: "Upload Step 3 — Upload Progression",
            caption:
              "Guided continuation of adding and assigning media items inside the Image panel without leaving the homepage canvas.",
          },
          {
            src: "/image-title-grid/Image upload proccess 4.webp",
            label: "Upload Step 4 — Upload Progression",
            caption:
              "Mid-flow media population state keeping merchants oriented between the sidebar item controls and live canvas preview.",
          },
          {
            src: "/image-title-grid/Image upload proccess 5.webp",
            label: "Upload Step 5 — Upload Progression",
            caption:
              "Further media setup step showing how additional grid items stay organized within the same compact accordion.",
          },
          {
            src: "/image-title-grid/Image upload proccess 6.webp",
            label: "Upload Step 6 — Completed Upload Sequence",
            caption:
              "Closing step of the upload flow before merchants move on to arranging row layout and responsive column counts.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Solution — Row Behavior, Minimal Styling & System Anatomy",
        body: "Once media is in place, merchants only make the decisions that matter: Single Row versus Multiple Rows, items per breakpoint, button state styling, and whether to save the block as a reusable Shared Component. Every control stays short, visual, and consistent with Storeberry's builder architecture.",
        images: [
          {
            src: "/image-title-grid/Row Behavior 1.webp",
            label: "Row Behavior 1 — Layout State",
            caption:
              "First frame of the Row Behavior sequence demonstrating how merchants switch and preview grid wrapping directly from the builder sidebar.",
          },
          {
            src: "/image-title-grid/Row Behavior 2.webp",
            label: "Row Behavior 2 — Layout State",
            caption:
              "Step 2 showing responsive row configuration in action without exposing complex CSS grid terminology.",
          },
          {
            src: "/image-title-grid/Row Behavior 3.webp",
            label: "Row Behavior 3 — Layout State",
            caption:
              "Step 3 demonstrating live visual feedback as row rules and item placement update on canvas.",
          },
          {
            src: "/image-title-grid/Row Behavior 4.webp",
            label: "Row Behavior 4 — Layout State",
            caption:
              "Step 4 in the row behavior flow comparing how cards align and distribute across available width.",
          },
          {
            src: "/image-title-grid/Row Behavior 5.webp",
            label: "Row Behavior 5 — Layout State",
            caption:
              "Step 5 capturing a key layout behavior transition between single-line and multi-row display logic.",
          },
          {
            src: "/image-title-grid/Row Behavior 6.webp",
            label: "Row Behavior 6 — Layout State",
            caption:
              "Step 6 verifying predictable card spacing and column balance under merchant-selected row settings.",
          },
          {
            src: "/image-title-grid/Row Behavior 7.webp",
            label: "Row Behavior 7 — Layout State",
            caption:
              "Step 7 continuing the row behavior matrix so merchants never encounter unexpected overflow or clipping.",
          },
          {
            src: "/image-title-grid/Row Behavior 8.webp",
            label: "Row Behavior 8 — Layout State",
            caption:
              "Step 8 highlighting clean row adjustment inside the sidebar with direct preview parity.",
          },
          {
            src: "/image-title-grid/Row Behavior 9.webp",
            label: "Row Behavior 9 — Layout State",
            caption:
              "Final state in the Row Behavior sequence confirming predictable wrapping behavior before styling.",
          },
          {
            src: "/image-title-grid/Button config 2.webp",
            label: "Style Tab & Button States",
            caption:
              "Focused Style controls for image corner radius, background, title typography, spacing, and CTA appearance across Enabled, Hover, and Active states—plus a simple 'Display as Full Width in Mobile' checkbox.",
          },
          {
            src: "/image-title-grid/component setting.webp",
            label: "Full Component Anatomy (Site Library & 3 Tabs)",
            caption:
              "Complete spec overview combining the Site Components picker (System vs. Shared) with all three panels: Content (drag-and-drop list, Row Behavior toggle, and exact breakpoint inputs for Mobile, Small Tablet, Tablet, Desktop), Style (spacing padding and Advance Setting), and General (Component Name and Save as shared component).",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result — Live Responsive Storefront",
        body: "Shipped live on Storeberry in 2026. The finished grid sits naturally inside a real storefront layout, automatically adapting column counts and rhythm across desktop, tablet, and mobile so Hong Kong merchants get an editorial-grade homepage without touching code.",
        images: [
          {
            src: "/image-title-grid/Homepage Desktop.webp",
            label: "Storefront Result — Desktop",
            caption:
              "Full desktop homepage preview placing the 'Our Mission' grid in context as a clean 6-column single row between featured products and the editorial highlight section.",
          },
          {
            src: "/image-title-grid/Homepage Tablet.webp",
            label: "Storefront Result — Tablet",
            caption:
              "Tablet viewport preview showing the grid gracefully reflowed into 3 columns × 2 rows while keeping photography legible and balanced.",
          },
          {
            src: "/image-title-grid/Homepage Mobile.webp",
            label: "Storefront Result — Mobile",
            caption:
              "Mobile storefront preview displaying a thumb-friendly 2 columns × 3 rows layout so category labels and imagery remain crisp on smaller screens.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Reflection — Simple UI, Strict Specs Underneath",
        body: "Simplifying the merchant UI did not mean simplifying engineering rigor. Benchmarking Shopify taught me what to hide from store owners; translating every visual rule into a strict token table ensured frontend developers received exact, unambiguous specs so the live product matched the design system.",
        images: [
          {
            src: "/image-title-grid/Editor UI.webp",
            label: "Developer Variable Token Mapping Table",
            caption:
              "Engineering handoff mapping Container, Title, Gallery Item, and Button properties directly to design tokens (such as bg.surface, space.6, radius.sm, ratio.gallery.card, and font.sans Inter) to keep Figma and code in sync.",
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  if (projects.length === 0) return undefined;
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
