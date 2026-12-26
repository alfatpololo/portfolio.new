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
  {
    slug: "fonts-picker",
    title: "Fonts Picker / Selector",
    tag: "Web Builder · Design System",
    description:
      "A visual, multilingual-aware font selector that lets merchants preview typefaces, compare weights, and verify CJK language support before applying changes.",
    imgSrc: "/fonts-picker/font picker 1.svg",
    overview:
      "In Storeberry's Style settings, merchants configure separate Heading and Content typography across Hong Kong Traditional Chinese, Hong Kong English, and Japanese storefronts. Working solo, I redesigned the font picking experience from plain text dropdowns into a searchable visual selector with live specimen previews, upfront weight controls, and explicit language-support badges so merchants stop guessing how a typeface will look—or break—across locales.",
    highlights: [
      "Replaces blind text dropdowns with searchable System Fonts and Google Fonts preview cards ('Aa The quick brown fox')",
      "Explicit Language Support badges (EN, ZH, ZH - TW) prevent broken glyph fallbacks across multilingual stores",
      "Evolved from a cramped vertically stacked panel into a side-by-side drawer so browsing and configuring stay visible together",
      "Upgraded font weight from a nested dropdown to a one-click segmented control (Regular, Medium, Bold) alongside an 'Aa Bb Cc 123' preview",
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
      "Inside Storeberry's Site style panel, typography isn't a single global choice—merchants assign fonts separately for Traditional Chinese (HK), English (HK), and Japanese across Headings, Content, and Links. Relying on plain dropdown names forces non-technical store owners into trial and error: picking a font blind, saving to check the preview, and discovering too late that the font lacks Chinese glyph support or doesn't match their brand tone.",
    solution:
      "I introduced a dedicated Select Font Family drawer grouped into System Fonts and Google Fonts with live specimen cards and instant search filtering. Selecting a typeface opens Fonts Config with a larger 'Aa Bb Cc 123' preview, clear EN / ZH / ZH - TW support tags, and an explicit Apply Font action. After noticing that stacking the config below the list squeezed visible fonts on smaller laptop heights, I moved Fonts Config into a side-by-side dual pane and turned the Weight dropdown into a direct Regular / Medium / Bold toggle.",
    result:
      "Shipped live inside Storeberry's Online Store style editor in 2026. Merchants can now search, visually compare, verify multilingual compatibility, and lock in font weights in a single flow without losing their place in the Site settings panel—cutting the guesswork out of setting up Hong Kong and APAC storefronts.",
    notes:
      "Solo end-to-end design (2026) for Storeberry's Online Store Style editor (demo environment: Storeberry Flower Uat). All three design screens map directly to the workflow evolution—from visual discovery to the stacked configuration draft and the final side-by-side selector.",
    showcase: [
      "/fonts-picker/font picker 1.svg",
      "/fonts-picker/font picker 2.svg",
      "/fonts-picker/font picker 3.svg",
    ],
    milestones: [
      {
        id: "context",
        title: "Context",
        body: "Storeberry merchants serve multilingual shoppers, which is why the Online Store > Style > Site panel splits Heading and Content font families across Hong Kong Traditional Chinese, Hong Kong English, and Japanese. Getting typography right sets the tone for the entire storefront alongside primary colors, borders, and links.",
        images: [
          {
            src: "/fonts-picker/font picker 1.svg",
            label: "Visual Font Browser (System vs. Google Fonts)",
            caption:
              "Triggered right beside the Site style panel, the Select Font Family drawer replaces blind dropdown lists with live search and 'Aa The quick brown fox' preview cards separated into System Fonts (Arial, Times New Roman, Georgia, Verdana) and Google Fonts (Inter, Roboto, Poppins, Plus Jakarta Sans).",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem",
        body: "Standard font dropdowns hide the two things merchants actually need before clicking Save: what the typeface looks like and which scripts it supports. For Hong Kong and regional stores juggling English and Chinese copy on the same page, picking an incompatible font causes awkward fallback styling and repeated trial-and-error edits.",
        images: [],
      },
      {
        id: "design-decision",
        title: "Iteration — Stacked Drawer Bottleneck",
        body: "My first configuration draft placed the Fonts Config panel vertically beneath the font list so users could adjust weight and inspect language coverage in one column. While functional, it visually cramped the browser—cutting the scrollable font list down to fewer than three visible cards and hiding weight choices inside another dropdown.",
        images: [
          {
            src: "/fonts-picker/font picker 2.svg",
            label: "Draft 1 — Vertically Stacked Fonts Config",
            caption:
              "Selecting Arial reveals Fonts Config underneath with an 'Aa Bb Cc 123' specimen, a Weight dropdown (Bold), Language Support pills (EN, ZH, ZH - TW), and an Apply Font button—solving clarity but squeezing list browsing space.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Solution — Dual-Pane Drawer & Instant Controls",
        body: "To give merchants breathing room without covering the entire storefront preview, I split Select Font Family and Fonts Config into side-by-side panels. Users can filter fonts live (e.g., searching 'M' for Montserrat and Merriweather) while toggling Regular, Medium, or Bold in one click and checking EN, ZH, and ZH - TW coverage before applying.",
        images: [
          {
            src: "/fonts-picker/font picker 3.svg",
            label: "Final — Side-by-Side Search & Segmented Weights",
            caption:
              "Typing 'M' filters both System and Google Fonts instantly while the right-hand Fonts Config displays Montserrat with a 1-click Regular / Medium / Bold segmented control, Aa Bb Cc 123 preview, and multilingual support badges before clicking Apply Font.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result",
        body: "Shipped live inside Storeberry's Online Store style customizer in 2026. Merchants gained a calm, self-contained workflow to browse, filter, verify language compatibility, and apply weights without jumping back and forth between dropdowns and live storefront reloads.",
        images: [],
      },
      {
        id: "reflection",
        title: "Reflection",
        body: "Comparing the stacked draft against the side-by-side layout underscored how much spatial hierarchy shapes confidence in editor tools. Even more important for APAC e-commerce was treating Language Support as a first-class metadata tag—saving merchants from broken typography before it ever reaches a customer.",
        images: [],
      },
    ],
  },
  {
    slug: "store-availability",
    title: "Store Availability",
    tag: "Web Builder · E-Commerce SaaS",
    description:
      "A collapsible per-branch stock accordion on Storeberry's omnichannel product page, so shoppers can check nearby store stock before they buy.",
    imgSrc: "/store-availability/STORE AVAILABILITY.svg",
    overview:
      "Storeberry's product detail page serves shoppers who want to know whether an item is ready at a physical branch, not only whether it exists in the warehouse. Working solo, I designed the Store Availability accordion that sits with the variant selectors, shows per-branch status at a glance, and defines clear in-stock, low-stock, and out-of-stock rules for engineers.",
    highlights: [
      "Per-branch stock list inside an accordion placed directly below the Color and Size selectors",
      "Three explicit states — In Stock, Low Stock, Out of Stock — with counts shown only when a count helps",
      "JSON payload examples for in_stock, low_stock, and out_of_stock using storeName, stockStatus, and stockCount",
      "Field specification that documents when the count appears and states that stockCount: 0 is omitted from the badge",
      "Design-token mapping for the accordion shell so it matches sibling accordions on the product page",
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
      "On an omnichannel storefront, shoppers often check a product page to decide whether to buy online or visit a branch. Plain product pages hide branch-level stock, so customers call the store or arrive to find the last unit gone. Even when stock data exists, raw counts and ambiguous labels raise more questions than they answer — especially when a branch has zero stock or only a few units left.",
    solution:
      "I designed Store Availability as a collapsible accordion that sits below the Color and Size selectors, listing each branch with its name on the left and status on the right. The design defines three states — In Stock with an available count, Low Stock with a small remaining count, and Out of Stock with no count — paired with JSON payload samples and a field table so engineering and content stay aligned. Counts are omitted on the Out of Stock badge (stockCount: 0), and the component anatomy, collapsed header, and token mapping are documented for handoff.",
    result:
      "Shipped live on Storeberry in 2026 as part of the omnichannel product detail page. Shoppers can open the accordion and see which branches carry the product, while the engineering team received payload examples and state rules that cover zero-stock and low-stock edge cases without guesswork.",
    notes:
      "Solo end-to-end design (2026) for Storeberry's Online Store product detail page. Screens use demo catalog data (Camp Fire Family SolarSafe Tee). Branch names in the PDP frames are placeholder stores; the JSON samples cover the full in-stock, low-stock, and out-of-stock range.",
    showcase: [
      "/store-availability/STORE AVAILABILITY.svg",
      "/store-availability/PDP - With Collapsed Accordion 01.svg",
      "/store-availability/PDP - With Collapsed Accordion 02.svg",
      "/store-availability/PDP - With Collapsed Accordion 03.svg",
      "/store-availability/PDP - With Collapsed Accordion 04.svg",
      "/store-availability/PDP - With Collapsed Accordion 05.svg",
      "/store-availability/PDP - With Collapsed Accordion 06.svg",
      "/store-availability/Property 1=collasped accordion.svg",
      "/store-availability/Property 1=store-availability-accordion.svg",
      "/store-availability/Property 1=base-accordion.svg",
      "/store-availability/Property 1=spec-accordion.svg",
      "/store-availability/Property 1=promotion-accordion.svg",
      "/store-availability/Variant 1_ In Stock.svg",
      "/store-availability/Variant 2_ Low Stock.svg",
      "/store-availability/Variant 3_ Out of Stock.svg",
      "/store-availability/Data Structure JSON 01.svg",
      "/store-availability/Data Structure JSON 02.svg",
      "/store-availability/Data Structure JSON 03.svg",
      "/store-availability/Description Field.svg",
      "/store-availability/Editor UI.svg",
    ],
    milestones: [
      {
        id: "context",
        title: "Context",
        body: "Storeberry's product detail page stacks Promotion Information, Product Information, Color and Size selectors, and Product Specifications in one column. For merchants who sell online and through Hong Kong branches, shoppers need branch-level availability close to the buy decision. Store Availability extends that stack with one accordion that lists stock per store.",
        images: [
          {
            src: "/store-availability/STORE AVAILABILITY.svg",
            label: "Store Availability — Feature Overview",
            caption:
              "Overview board that collects the accordion variants, the three status cards, the PDP placement, JSON samples, and the field and token specs in one place.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 01.svg",
            label: "PDP — Store Availability Expanded",
            caption:
              "On the live product page, Store Availability sits below the Color (White, Camouflage) and Size (XS, S, MD) selectors and lists Broadway Flagship (15 available), Soho Boutique (8 available), and Brooklyn Warehouse (24 available), each marked In Stock.",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem",
        body: "Before this feature, branch stock lived outside the storefront. Shoppers had to call a branch or take a chance on visiting, and merchants had no structured way to answer whether an item is available in store right now. A collapsed accordion is the default state on the page, so the component has to earn the tap: the header must read clearly and the open list must scan in one glance.",
        images: [
          {
            src: "/store-availability/PDP - With Collapsed Accordion 02.svg",
            label: "PDP — Store Availability Collapsed (Default State)",
            caption:
              "The default frame shows the accordion closed between the variant selectors and Product Specifications, so the product page stays short until a shopper asks for branch detail.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Design Decision — States, Hierarchy & Edge Cases",
        body: "I treated branch availability as three states rather than one number. In Stock pairs the status with an available count, Low Stock shows a small remaining count, and Out of Stock shows the status alone. Collapsed and expanded accordion variants share one shell across Store Availability, Promotion Information, and Product Information, so the page keeps a single accordion pattern.",
        images: [
          {
            src: "/store-availability/Property 1=collasped accordion.svg",
            label: "Accordion — Collapsed Header",
            caption:
              "The closed header row with a chevron gives shoppers one predictable tap target and marks the default state of the component.",
          },
          {
            src: "/store-availability/Property 1=store-availability-accordion.svg",
            label: "Accordion — Store Availability Expanded",
            caption:
              "The expanded state lists branch names on the left and stock status with counts on the right, with the three branches stacked in a single column.",
          },
          {
            src: "/store-availability/Variant 1_ In Stock.svg",
            label: "State Card — In Stock",
            caption:
              "In Stock card pairs the positive status label with the available unit count for a branch that has healthy stock.",
          },
          {
            src: "/store-availability/Variant 2_ Low Stock.svg",
            label: "State Card — Low Stock",
            caption:
              "Low Stock card surfaces a small remaining count so the shopper can see limited availability at that branch.",
          },
          {
            src: "/store-availability/Variant 3_ Out of Stock.svg",
            label: "State Card — Out of Stock",
            caption:
              "Out of Stock card shows the status only; a count of zero is not shown on the badge.",
          },
          {
            src: "/store-availability/Property 1=base-accordion.svg",
            label: "Accordion — Base Expanded Row",
            caption:
              "The shared expanded accordion row that serves as the base for promotion and product information content on the same page.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Final Design — Payloads, Field Spec & Token Mapping",
        body: "The handoff pairs the UI with the data contract. JSON samples cover in_stock, low_stock, and out_of_stock using storeName, stockStatus, and stockCount; a field specification documents when the count is shown and confirms that stockCount: 0 is omitted from the badge. The accordion token map ties the editor UI to the design system, and the shared shell is shown with promotion and specification content so the same component serves multiple sections.",
        images: [
          {
            src: "/store-availability/Data Structure JSON 01.svg",
            label: "JSON Payload — Out of Stock",
            caption:
              "Sample payload for a branch with out_of_stock status and stockCount 0 (Brooklyn Warehouse, Camp Fire Family SolarSafe Tee).",
          },
          {
            src: "/store-availability/Data Structure JSON 02.svg",
            label: "JSON Payload — Low Stock",
            caption:
              "Sample payload for a branch with low_stock status and a low stockCount (Soho Boutique, stockCount 3).",
          },
          {
            src: "/store-availability/Data Structure JSON 03.svg",
            label: "JSON Payload — In Stock",
            caption:
              "Sample payload for a branch with in_stock status and a healthy stockCount (Broadway Flagship, stockCount 15).",
          },
          {
            src: "/store-availability/Description Field.svg",
            label: "Field Specification — storeName, stockStatus & stockCount",
            caption:
              "Field table for the payload: storeName (display name shown in the UI), stockStatus (badge variant: in_stock, low_stock, out_of_stock), and stockCount (exact inventory count; omitted from the badge when 0).",
          },
          {
            src: "/store-availability/Property 1=spec-accordion.svg",
            label: "Accordion Shell — Product Specification Content",
            caption:
              "The same accordion shell filled with product specification rows (product name, material, rating), showing reuse beyond stock data.",
          },
          {
            src: "/store-availability/Property 1=promotion-accordion.svg",
            label: "Accordion Shell — Promotion & Terms Content",
            caption:
              "An expanded accordion with remaining time, promotion duration, selected variants, and related promotion links, documenting how rich content behaves inside the shell.",
          },
          {
            src: "/store-availability/Editor UI.svg",
            label: "Editor UI — Accordion Design Token Mapping",
            caption:
              "Token table for the accordion: Background Expanded bg.surface, Background Collapsed bg.primary.soft, Border Expanded border.default, Border Collapsed border.primary.soft, Border Radius radius.md (8px); Title colors, Inter font family, 16px size, 600 weight; Store Item background, divider, and padding space.3 (12px) with space.5 (20px).",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result — Full PDP Integration",
        body: "Shipped live on Storeberry in 2026. Full PDP frames walk through the feature in context: the accordion opens directly under Color and Size, keeps its state styling consistent with sibling accordions (Promotion Information, Product Information, Product Specifications), and shows branch rows that scan cleanly at desktop width.",
        images: [
          {
            src: "/store-availability/PDP - With Collapsed Accordion 03.svg",
            label: "PDP — Expanded List with Free Gift & Specs",
            caption:
              "Expanded Store Availability list shown together with the Free Gift row and Product Specifications below it.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 04.svg",
            label: "PDP — Expanded Accordion in Page Context",
            caption:
              "Expanded accordion frame with the Color and Size selectors above and Product Specifications below.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 05.svg",
            label: "PDP — Branch Row Spacing Check",
            caption:
              "Expanded accordion state that verifies branch row spacing and the right-aligned In Stock status at desktop width.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 06.svg",
            label: "PDP — Final Expanded Frame",
            caption:
              "Final expanded frame that confirms the accordion sits cleanly inside the full product page stack.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Reflection",
        body: "Placing branch stock next to the variant selectors made it part of the buy decision instead of a footnote. The clearest lesson was writing the edge-case rules down: stating that stockCount: 0 is omitted from the badge and giving exact token mappings prevented the kind of tiny mismatch that later turns into a bug. Next, I would test how three or more branches behave when a store has ten or more locations, and define truncation and empty-state copy for stores that do not offer in-store stock.",
        images: [],
      },
    ],
  },
  {
    slug: "navbar-row-settings",
    title: "Navbar Row Settings",
    tag: "Web Builder · E-Commerce SaaS",
    description:
      "Row-based controls for Storeberry's header menu, so merchants can shape multi-row navigation, alignment, and dividers without touching a theme file.",
    imgSrc: "/navbar-row-settings/Content config 02.svg",
    overview:
      "Storeberry's header menu is configured inside the web builder's Configuration panel under Header and Menu. Working solo, I designed the Menu Content and Style controls that let merchants split navigation into up to four rows, set how many items sit per row, choose alignment, and turn dividers on or off, with the editor canvas updating as they change values.",
    highlights: [
      "Menu Layout controls in the Content tab: Number of rows (1–4), Items per row, Alignment (Left, Center, Right), and Show Divider",
      "Row options grew from three to four after testing longer storefront menus",
      "Show Divider adds separators between rows and a closing rule under the list in the canvas preview",
      "Style tab groups Background, Border (with Divider color and size), List Item, Thumbnails, Banner & Card Display, and Advance Setting",
      "Sticky Revert Default Setting action at the bottom of the Style tab gives a safe way back to defaults",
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
      "The header menu started as a single row, which worked for small catalogs. Merchants with more departments and campaign pages needed a multi-row navigation, yet the Menu section stayed collapsed in the Configuration panel and the canvas drew every tab item in one wrapping line. With one row selected and twelve tab items, the preview still broke onto a second line with no control over alignment or separation, so the preview did not match what merchants intended.",
    solution:
      "I added a Menu style panel under Header in Configuration with a Content tab that makes row structure explicit: Number of rows as a segmented control, Items per row, Alignment (Left, Center, Right), and a Show Divider toggle. The canvas redraws as each value changes, and the row options grew to four to cover denser menus. The Style tab carries the visual controls — Background, Border (with Divider color and size), List Item, Thumbnails, Banner & Card Display, Advance Setting — plus a persistent Revert Default Setting action at the bottom.",
    result:
      "Shipped live in Storeberry's web builder in 2026. Merchants can shape a multi-row header navigation, add or remove divider lines, and restyle the header from one panel while the canvas updates in place. The sticky reset action gives a safe way back to defaults without hunting through sections.",
    notes:
      "Solo end-to-end design (2026) for Storeberry's web builder. Demo canvas uses placeholder tab items (Abcde Limited Store). The screenshot set covers Content tab frames 01–04 and Style tab frames 05–07.",
    showcase: [
      "/navbar-row-settings/Content config 01.svg",
      "/navbar-row-settings/Content config 02.svg",
      "/navbar-row-settings/Content config 03.svg",
      "/navbar-row-settings/Content config 04.svg",
      "/navbar-row-settings/Style Config 05.svg",
      "/navbar-row-settings/Style Config 06.svg",
      "/navbar-row-settings/Style Config 07.svg",
    ],
    milestones: [
      {
        id: "context",
        title: "Context",
        body: "In Storeberry's web builder, the header lives in the Configuration panel under Site Components. Header and Menu appear as collapsed sections, and the canvas shows the storefront header as it will render. Every menu change starts from this panel, so the row controls had to fit inside the same compact inspector pattern used by other components.",
        images: [
          {
            src: "/navbar-row-settings/Content config 01.svg",
            label: "Configuration Panel — Header & Menu Entry",
            caption:
              "The Configuration panel lists Header and Menu as collapsed sections while the editor canvas shows an empty header preview — the entry point before menu structure is set.",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem — Menus Outgrowing One Row",
        body: "With one row selected and Items per row set to 6, twelve tab items still wrapped onto a second line on the canvas. Merchants had no control to declare the row structure they wanted, and the first pass offered only three row options, which left denser navigation plans without a clean target layout.",
        images: [
          {
            src: "/navbar-row-settings/Content config 02.svg",
            label: "Early Content Controls — Three Row Options",
            caption:
              "The first pass limited Number of rows to 1–3, with Items per row set to 6 and Alignment Left; twelve tab items still broke onto a second line in the canvas.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Design Decision — Rows, Alignment & Dividers",
        body: "I made row structure a direct choice instead of an emergent result. Number of rows became a segmented control that expanded to four options, paired with Items per row and a three-way Alignment control. Show Divider became a single toggle that draws rules between rows and under the list, so merchants can separate multi-row navigation without editing borders item by item.",
        images: [
          {
            src: "/navbar-row-settings/Content config 03.svg",
            label: "Menu Layout — Four Row Options",
            caption:
              "Number of rows expanded to 1–4 for longer menus, with the canvas keeping a live preview as values change.",
          },
          {
            src: "/navbar-row-settings/Content config 04.svg",
            label: "Show Divider Enabled",
            caption:
              "Turning Show Divider on draws a separator between the rows and closes the list with a bottom rule in the preview.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Final Design — Style Tab & Divider Controls",
        body: "Structure decisions sit in Content, visual decisions sit in Style. The Style tab groups Background, Border, List Item, Thumbnails, Banner & Card Display, and Advance Setting, with Divider Color and Divider size nested inside Border. A sticky Revert Default Setting button stays at the bottom so merchants can undo style changes without scrolling back.",
        images: [
          {
            src: "/navbar-row-settings/Style Config 05.svg",
            label: "Style Tab Entry — Collapsed Menu Panel",
            caption:
              "Opening the Menu section in the Configuration panel while the two-row menu preview stays visible on the canvas.",
          },
          {
            src: "/navbar-row-settings/Style Config 06.svg",
            label: "Style Tab — Appearance & Layout Controls",
            caption:
              "The Style tab lists Background, Border, List Item, Thumbnails, Banner & Card Display, and Advance Setting, with a sticky Revert Default Setting action at the bottom.",
          },
          {
            src: "/navbar-row-settings/Style Config 07.svg",
            label: "Style Tab — Border & Divider Settings Expanded",
            caption:
              "Expanding Border reveals Divider Color (Neutral-light) and Divider size (sm) while the rest of the Style sections stay in place.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result",
        body: "Shipped live on Storeberry in 2026. Merchants can build a multi-row header menu, line up items to the left, center, or right, add dividers, and restyle the header from one panel while the canvas reflects each change. The pattern matches the Content and Style tab split used by other builder blocks, so the header settings feel familiar next to product and gallery components.",
        images: [],
      },
      {
        id: "reflection",
        title: "Reflection",
        body: "The row controls looked simple on screen, but most of the work was deciding what happens when item count, row count, and alignment disagree — for example, twelve items across one row with six per row. Next, I would add an explicit overflow rule and an empty state for menus with fewer items than a row can hold, and test the sticky reset action against long pages where the panel scrolls past several sections.",
        images: [],
      },
    ],
  },
  {
    slug: "template-library",
    title: "Template Library",
    tag: "Web Builder · E-Commerce SaaS",
    description:
      "A guided template and style selection flow that takes Storeberry merchants from a first template choice to a customized storefront, without forcing a full redesign at every step.",
    imgSrc: "/template-library/Change style flow/theme library.svg",
    overview:
      "Storeberry merchants choose a template and a style before they ever open the editor. Working solo, I designed the Template Library flow that serves three entry points — the first-run Quick Journey, Change Theme, and Change Style — with one shared template picker, a style grid, a desktop-and-mobile Style Preview, a clear confirmation step, and a loading transition into the web builder. The result lets merchants switch a look without losing their layout, or switch a template without guessing what happens next.",
    highlights: [
      "One shared template picker reused across Quick Journey, Change Theme, and Change Style, with category tabs (All, SaaS, Fashion, Product, Portfolio, Business) and search",
      "Style grid that keeps the current selection marked so each flow starts from the merchant's real choice",
      "Style Preview pairs Desktop and Mobile views and states that the layout stays while the visual style changes",
      "Confirmation dialog summarizes TEMPLATE and STYLE rows and notes that the setup can be changed in the editor at any time",
      "Loading screen and loaded editor close the loop, and Style & Configuration keeps Theme Library one click away for later changes",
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
      "Choosing a template and choosing a style are different decisions, and merchants often confuse them. Changing a look can accidentally change the layout; changing a template can feel like losing previous work. When each entry point used its own picker and preview, shoppers had to guess what would change and what would stay. The flow also needed to explain itself for a first-time store owner who has not opened the editor yet.",
    solution:
      "I unified the flow around two separate layers: a template picker (Choose a Template) and a style grid (Choose a Style). The same picker and style grid serve Quick Journey, Change Theme, and Change Style, with the current selection kept visible and an action label that matches the path. The Style Preview screen compares Desktop and Mobile side by side and states plainly that the template layout stays and only the visual style changes. A small 'Use this setup?' dialog restates the TEMPLATE and STYLE choice, a loading screen prepares the store design, and the editor opens with a live preview. Inside the editor, Style & Configuration keeps Theme Library reachable for later changes.",
    result:
      "Shipped live in Storeberry in 2026. Merchants can move from a first-run template choice to a customized storefront with a clear preview before committing, and can revisit templates or styles later through Theme Library without redoing the whole setup. Because preview text says what changes, the flows are easier to explain and easier to trust.",
    notes:
      "Solo end-to-end design (2026) for Storeberry's template and style onboarding. Demo storefronts use placeholder catalog data (Abcde Limited Store) with apparel and accessories images. The 23 screens cover three flows of the same system: Change Style, Change Theme, and the Quick Journey path where no alternate style or theme is chosen.",
    showcase: [
      "/template-library/Quick Journey - No choosing another Style or Theme/1. Let’s build your store.svg",
      "/template-library/Quick Journey - No choosing another Style or Theme/2. Choose a Template.svg",
      "/template-library/Quick Journey - No choosing another Style or Theme/4. Choose a Style.svg",
      "/template-library/Quick Journey - No choosing another Style or Theme/6. Apply Setup Confirmation.svg",
      "/template-library/Quick Journey - No choosing another Style or Theme/8. Editor Loaded — Clean State.svg",
      "/template-library/Quick Journey - No choosing another Style or Theme/9. Editor Loaded — Style Configuration Open.svg",
      "/template-library/Quick Journey - No choosing another Style or Theme/Ready to Customize.svg",
      "/template-library/Change style flow/theme library.svg",
      "/template-library/Change style flow/4. Choose a Style.svg",
      "/template-library/Change style flow/6. Apply Setup Confirmation.svg",
      "/template-library/Change style flow/8. Editor Loaded — Clean State.svg",
      "/template-library/Change style flow/9. Editor Loaded — Style Configuration Open.svg",
      "/template-library/Change style flow/11. Loaded Theme.svg",
      "/template-library/Change style flow/Ready to Customize.svg",
      "/template-library/Change style flow/Ready to Customize-1.svg",
      "/template-library/Change Theme Flow/theme library.svg",
      "/template-library/Change Theme Flow/4. Choose a Style.svg",
      "/template-library/Change Theme Flow/6. Apply Setup Confirmation.svg",
      "/template-library/Change Theme Flow/8. Editor Loaded — Clean State.svg",
      "/template-library/Change Theme Flow/9. Editor Loaded — Style Configuration Open.svg",
      "/template-library/Change Theme Flow/11. Loaded Theme.svg",
      "/template-library/Change Theme Flow/Ready to Customize.svg",
      "/template-library/Change Theme Flow/Ready to Customize-1.svg",
    ],
    milestones: [
      {
        id: "context",
        title: "Context — Three Entry Points, One Picker",
        body: "Merchants meet templates in three places: the first-run Quick Journey, Change Theme inside the editor, and Change Style when only the look should change. All three started from the same Choose a Template step, so it had to show the catalog clearly, mark the current selection, and carry the right action label for each path.",
        images: [
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/1. Let’s build your store.svg",
            label: "Quick Journey — Let’s Build Your Store",
            caption:
              "First-run onboarding for a new Storeberry store, the starting point before any template or style is chosen.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/2. Choose a Template.svg",
            label: "Choose a Template — Template Picker",
            caption:
              "Template picker with category tabs (All, SaaS, Fashion, Product, Portfolio, Business), search, and preview cards for each layout; the current template is marked with a check.",
          },
          {
            src: "/template-library/Change style flow/theme library.svg",
            label: "Template Picker — Change Style Flow",
            caption:
              "The same Choose a Template modal opened from the editor: Commerce Style is selected and the primary action reads Apply Theme.",
          },
          {
            src: "/template-library/Change Theme Flow/theme library.svg",
            label: "Template Picker — Change Theme Flow",
            caption:
              "Template picker opened from the Change Theme path with Minimal Catalog selected, showing that the picker carries the current choice into the flow.",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem — Template vs. Style Confusion",
        body: "A template controls layout and a style controls visual treatment, yet both pickers looked like generic card grids. Without the current choice marked and a clear action label, merchants could not tell whether they were about to change their layout or only their colors and type. The same style grid had to behave well whether a merchant arrived from onboarding, a theme change, or a quick style swap.",
        images: [
          {
            src: "/template-library/Change style flow/4. Choose a Style.svg",
            label: "Choose a Style — Change Style Flow",
            caption:
              "Style grid opened after template selection, with Luxury Neutral marked Selected so the current look stays visible.",
          },
          {
            src: "/template-library/Change Theme Flow/4. Choose a Style.svg",
            label: "Choose a Style — Change Theme Flow",
            caption:
              "The same style grid with Modern Minimal selected, confirming each flow keeps the chosen preset in view.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/4. Choose a Style.svg",
            label: "Choose a Style — Quick Journey",
            caption:
              "In the first-run Quick Journey, the style step pre-selects a recommended style instead of asking the merchant to switch template or theme.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Design Decision — Preview, Confirm, Then Load",
        body: "I split commitment into three light steps. Style Preview shows Desktop and Mobile side by side and states that the template layout stays while the visual style changes. A small confirmation dialog repeats the TEMPLATE and STYLE rows and reminds merchants the setup can be changed later. A loading screen then prepares the store design before the editor opens.",
        images: [
          {
            src: "/template-library/Change style flow/6. Apply Setup Confirmation.svg",
            label: "Style Preview — Desktop & Mobile",
            caption:
              "Preview step pairing the template with the new style: Desktop and Mobile toggle, the line 'Same template layout. New visual style.', and Back / Use This Setup actions.",
          },
          {
            src: "/template-library/Change Theme Flow/6. Apply Setup Confirmation.svg",
            label: "Style Preview — Change Theme Flow",
            caption:
              "The preview step reused in the Change Theme flow, showing the chosen style applied to the storefront before the merchant commits.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/6. Apply Setup Confirmation.svg",
            label: "Style Preview — Quick Journey",
            caption:
              "First-run preview showing the recommended style on the storefront before the merchant confirms.",
          },
          {
            src: "/template-library/Change style flow/8. Editor Loaded — Clean State.svg",
            label: "Confirmation — Use This Setup? (Change Style)",
            caption:
              "Confirm dialog summarizing the choice as TEMPLATE and STYLE rows, with a note that the setup can be changed in the editor at any time.",
          },
          {
            src: "/template-library/Change Theme Flow/8. Editor Loaded — Clean State.svg",
            label: "Confirmation — Use This Setup? (Change Theme)",
            caption:
              "The same confirm dialog in the Change Theme flow, keeping the wording and actions consistent.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/8. Editor Loaded — Clean State.svg",
            label: "Confirmation — Use This Setup? (Quick Journey)",
            caption:
              "Confirmation step for the first-run flow, restating the chosen template and style before loading.",
          },
          {
            src: "/template-library/Change style flow/9. Editor Loaded — Style Configuration Open.svg",
            label: "Loading — Preparing Your Store Design (Change Style)",
            caption:
              "Transition screen with a progress indicator that tells the merchant the store design is being prepared.",
          },
          {
            src: "/template-library/Change Theme Flow/9. Editor Loaded — Style Configuration Open.svg",
            label: "Loading — Preparing Your Store Design (Change Theme)",
            caption:
              "Loading state reused after the Change Theme confirmation, covering the wait while the new layout is applied.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/9. Editor Loaded — Style Configuration Open.svg",
            label: "Loading — Preparing Your Store Design (Quick Journey)",
            caption:
              "First-run loading state that leads into the editor for the recommended setup.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Final Design — Loaded Editor States",
        body: "Each flow ends in the same web builder shell: Site Components on the left, the live storefront preview in the middle, and the Component Edit Panel on the right. The frames differ by what changed — a new style keeps the template layout, while a new theme renders a different storefront — which gives the preview a clear before-and-after role.",
        images: [
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/Ready to Customize.svg",
            label: "Editor Loaded — Quick Journey Result",
            caption:
              "The storefront opens in the web builder with Site Components, Component Edit Panel, and a live preview of the recommended template and style.",
          },
          {
            src: "/template-library/Change style flow/Ready to Customize.svg",
            label: "Editor Loaded — Change Style Result (Filled Button)",
            caption:
              "Loaded editor after applying the new style: the layout stays the same while the hero button updates to the filled style.",
          },
          {
            src: "/template-library/Change style flow/Ready to Customize-1.svg",
            label: "Editor Loaded — Change Style Result (Outlined Button)",
            caption:
              "Second state of the same loaded editor, with the hero button shown in its outlined variation.",
          },
          {
            src: "/template-library/Change Theme Flow/Ready to Customize.svg",
            label: "Editor Loaded — Change Theme (Before State)",
            caption:
              "Loaded editor view with the original apparel storefront preview and the Site Components / Component Edit Panel open.",
          },
          {
            src: "/template-library/Change Theme Flow/Ready to Customize-1.svg",
            label: "Editor Loaded — Change Theme (New Layout)",
            caption:
              "After the theme switch, the preview renders the new layout with a full-bleed hero, 'Industrial design meets fashion', and an Add to cart button.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result — Theme Library as a Return Path",
        body: "After the flow, Style & Configuration in the editor groups System Styling (Global) and Theme Styling (Fundamental, Component), with Theme Library highlighted as the way back to the template picker. Merchants can return to the library after launch without starting over.",
        images: [
          {
            src: "/template-library/Change style flow/11. Loaded Theme.svg",
            label: "Style & Configuration — Theme Library Entry (Change Style)",
            caption:
              "The editor's Style & Configuration panel with Theme Library highlighted, giving merchants a consistent re-entry point after a style change.",
          },
          {
            src: "/template-library/Change Theme Flow/11. Loaded Theme.svg",
            label: "Style & Configuration — Theme Library Entry (Change Theme)",
            caption:
              "Style & Configuration with Theme Library highlighted in the Change Theme flow, so the same return path works after a full template change.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Reflection",
        body: "Templates and styles are easy to mix up when both are shown as card grids, so the flow works because it names the difference out loud at preview time. Next, I would test the picker with a larger template catalog and real search terms, and add a clearer warning when a template change could affect content the merchant already edited. I would also check how the three flows behave on small laptop heights where the preview needs to scroll.",
        images: [],
      },
    ],
  },
  {
    slug: "slider-header",
    title: "Slider Header",
    tag: "Web Builder · E-Commerce SaaS",
    description:
      "A header slider editor that lets merchants configure slides, autoplay, overlay content, buttons, navigation, and entrance animation for desktop, tablet, and mobile from one Banner Slider screen.",
    imgSrc: "/slider-header/Content Panel.svg",
    overview:
      "Storeberry's Banner Slider fills the first screen of a storefront, so it carries many connected settings: slide images, slider format, autoplay and transition timing, overlay text and buttons, navigation controls, and entrance animation. Working solo, I designed the Banner Slider configuration screen in the admin (Online Store) and the matching Slider Header Content and Style panels in the web builder, so merchants can adjust details against a live preview with breakpoint tabs for Desktop, Tablet, and Mobile.",
    highlights: [
      "Breakpoint tabs (Desktop All sizes, Tablet 1000px, Mobile 768px) so slide limits and layout can differ per screen size",
      "Slides panel with drag handles, a 2/6 counter, a Maximum 6 Slides rule, and a direct Add Image tile",
      "Image Animation group: Auto Scroll, Duration (Seconds), Loop Slides, Transition Effect, Direction, and Transition Duration",
      "Appearance group: Media Overlay toggle, Overlay Color, Overlay Style (Solid or Gradient), and Gradient Direction",
      "Navigation group: Icons (Arrows, Chevrons, Large Arrows, Large Chevrons, None), Icon Background (None, Circle, Square), and Pagination (None, Pagination, Counter)",
      "Typography reuses Storeberry's Fonts Picker for Title and Body, with Font size and Text Color",
      "Builder Style panel supports animation targets: Entire Components, Image + Content, Image Component, and Content Only",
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
      "A header slider is rarely set once and forgotten. Merchants test autoplay speed, overlay contrast, button labels, slide order, and how the slide enters on load — and each change affects the first thing a shopper sees. The settings also depend on each other: overlay options only matter when Media Overlay is on, buttons only matter when Enable button is on, and navigation controls sit beside layout choices that change per breakpoint. Without clear grouping and a visible preview, merchants have to save and reload the storefront to judge contrast or spacing.",
    solution:
      "The Banner Slider screen keeps every decision on one page, ordered from the image layer to the content layer: Slider Format (Boxed, Full Width, Full Screen) and Image Animation at the top, then Slides with a clear slide limit and reorder handles, then Text, Section Link, Appearance (Media Overlay, Overlay Color, Overlay Style Solid or Gradient, Gradient Direction), Button, Layout (Direction, Alignment, Position, Gap, Padding, Width, Height), Typography & Button Style, and Animation Target. Navigation options appear as direct dropdowns for Icons, Icon Background, and Pagination. Title and Body fonts open Storeberry's Fonts Picker with System and Google Fonts, and the same block is configurable from the builder's Slider Header Content and Style panels, where animation can target Entire Components, Image + Content, Image Component, or Content Only with per-element settings.",
    result:
      "Shipped live in Storeberry's admin and web builder in 2026. Merchants can build and tune a header slider for Desktop, Tablet, and Mobile from one screen, with slide limits and layout controls that match the live storefront. The builder's Slider Header panels complement it with slide thumbnails, slider behavior, overlay content editing, and granular animation targets.",
    notes:
      "Solo end-to-end design (2026) for Storeberry's Online Store banner slider and web builder Slider Header block. Admin frames use demo data from Storeberry Flower (Uat) with an SCG Shooter Combat Gear placeholder slide; builder frames use Abcde Limited Store with an outdoor hero image. Frames 1–13 follow the Banner Slider screen states, and the Content Panel and Style Panel files show the builder sidebar.",
    showcase: [
      "/slider-header/1.svg",
      "/slider-header/2.svg",
      "/slider-header/3.svg",
      "/slider-header/4.svg",
      "/slider-header/5.svg",
      "/slider-header/6.svg",
      "/slider-header/7.svg",
      "/slider-header/8.svg",
      "/slider-header/9.svg",
      "/slider-header/10.svg",
      "/slider-header/11.svg",
      "/slider-header/12.svg",
      "/slider-header/13.svg",
      "/slider-header/Content Panel.svg",
      "/slider-header/Style Panel.svg",
      "/slider-header/Style Panel 2.svg",
      "/slider-header/Style Panel 3.svg",
      "/slider-header/Style Panel 4.svg",
    ],
    milestones: [
      {
        id: "context",
        title: "Context — Banner Slider & Builder Block",
        body: "The slider is configured in two places: the admin Banner Slider screen under Online Store, and the Slider Header block inside the web builder. Both surfaces share the same mental model — slides first, then content on top, then timing and motion — so merchants meet the same terms and the same Fonts Picker in each place.",
        images: [
          {
            src: "/slider-header/1.svg",
            label: "Banner Slider — Default Configuration",
            caption:
              "The Banner Slider screen on Desktop (All sizes): Slider Format set to Full Width, Auto Scroll on with a 5 second duration, Fade transition, two of six slides, Title 'Shop Now', Body 'Here !!', and Media Overlay and Button both off.",
          },
          {
            src: "/slider-header/Content Panel.svg",
            label: "Builder — Slider Header Content Panel",
            caption:
              "The web builder Content panel for the Slider Header block: hero preview with 'Explore the Outdoors', slide list with Add Slide and Manage Media, slider behavior controls, overlay content toggle, Title/Body/Button fields, and content order.",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem — Connected Settings, Isolated Controls",
        body: "Most slider settings only make sense in context. Overlay contrast depends on the image behind it, button styling depends on whether a button is enabled, and navigation arrows compete with the overlay text for attention. When those controls are spread across panels or hidden until a toggle is flipped, merchants lose track of what is active. Motion adds another layer: the slide can animate as a whole, or image and content can move on different timings.",
        images: [],
      },
      {
        id: "design-decision",
        title: "Design Decision — Layer Order & Progressive Disclosure",
        body: "I ordered the screen from the image layer outward. Slider Format and Image Animation sit above the Slides list, so the frame and timing are set before the merchant edits content. Appearance and Button groups keep dependent controls together, and the Navigation group appears as direct dropdowns for Icons, Icon Background, and Pagination. Typography reuses the shared Fonts Picker so font choice stays consistent with the rest of Storeberry.",
        images: [
          {
            src: "/slider-header/2.svg",
            label: "Appearance & Buttons — Overlay and Button On",
            caption:
              "Media Overlay turned on with a solid rgba(0,0,0,0.5) overlay and Enable button turned on with Button 1 Text 'Shop Now'; Layout padding switches to Left and Right.",
          },
          {
            src: "/slider-header/3.svg",
            label: "Layout — Position Added Below Alignment",
            caption:
              "A Position control sits under Alignment so the content block can be placed while padding and gap stay explicit.",
          },
          {
            src: "/slider-header/4.svg",
            label: "Direction — Horizontal Layout",
            caption:
              "Direction set to Horizontal, with the Button Style row shown as Button Type with a Solid value.",
          },
          {
            src: "/slider-header/5.svg",
            label: "Overlay — Gradient with Direction Up",
            caption:
              "Overlay Style switched from Solid to Gradient and Gradient Direction set to Up, showing that the overlay controls adapt to the selected style.",
          },
          {
            src: "/slider-header/6.svg",
            label: "Buttons — Adding a Second Call to Action",
            caption:
              "Two buttons configured on a horizontal layout with a gradient overlay: Button 1 'Shop Now' and Button 2 'Call Us', with Add Button and Remove Button actions below.",
          },
          {
            src: "/slider-header/7.svg",
            label: "Navigation Controls — Icons, Icon Background & Pagination",
            caption:
              "With Media Overlay and Button off, the Navigation group appears: Icons Arrows, Icon Background Circle, and Pagination Dots, and Body becomes a multi-line text area.",
          },
          {
            src: "/slider-header/8.svg",
            label: "Navigation — Icons Dropdown",
            caption:
              "The Icons dropdown lists Arrows, Chevrons, Large Arrows, Large Chevrons, and None, so merchants can turn navigation arrows off without leaving the row.",
          },
          {
            src: "/slider-header/9.svg",
            label: "Navigation — Icon Background Dropdown",
            caption:
              "Icon Background offers None, Circle, and Square to match the button and overlay style.",
          },
          {
            src: "/slider-header/10.svg",
            label: "Navigation — Pagination Dropdown",
            caption:
              "Pagination offers None, Pagination, and Counter, covering dot indicators and a slide counter.",
          },
          {
            src: "/slider-header/11.svg",
            label: "Navigation Defaults with Compact Body Field",
            caption:
              "Navigation defaults (Arrows, Circle, Dots) after the overlay and button tests, with the Body field shown as a single-line input.",
          },
          {
            src: "/slider-header/12.svg",
            label: "Typography — Fonts Picker for Title",
            caption:
              "Opening the Title font dropdown shows System Fonts (Arial, Times New Roman, Georgia, Verdana) and Google Fonts (Inter, Roboto, Poppins) with 'Aa The quick brown fox' specimen cards.",
          },
          {
            src: "/slider-header/13.svg",
            label: "Typography — Font Config with Weight & Language Support",
            caption:
              "The Fonts Config popover repeats the specimen 'Aa Bb Cc 123', Weight dropdown, Language Support badges (EN, ZH, ZH - TW), and Apply Font, matching the Fonts Picker pattern used in Style settings.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Final Design — Animation Targets in the Builder",
        body: "Inside the builder's Slider Header Style panel, the Animation section sets the transition once and then decides what moves. Merchants choose an Animate target — Entire Components, Image + Content, Image Component, or Content Only — and tune Effect, Duration, Direction, and Start Delay to match the slide design.",
        images: [
          {
            src: "/slider-header/Style Panel 2.svg",
            label: "Builder Style Panel — Animate Image + Content",
            caption:
              "The Slider Header Style tab with Animate set to Image + Content, Transition effect Fade, Direction From right, Duration 600ms, and Start Delay 0ms.",
          },
          {
            src: "/slider-header/Style Panel 3.svg",
            label: "Builder Style Panel — Animate Image Component",
            caption:
              "Animate set to Image Component applies the transition to the image layer only, keeping the overlay text still.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result — Full Control with Live Preview",
        body: "Shipped live in Storeberry's admin and web builder in 2026. The Banner Slider screen covers slides, timing, overlay, buttons, navigation, layout, typography, and animation per breakpoint, while the builder's Slider Header Content and Style panels handle the same block beside a live hero preview.",
        images: [
          {
            src: "/slider-header/Style Panel.svg",
            label: "Builder Style Panel — Animate Entire Components",
            caption:
              "Animate set to Entire Components moves image and content together with Fade, From right, 600ms duration, and 0ms start delay.",
          },
          {
            src: "/slider-header/Style Panel 4.svg",
            label: "Builder Style Panel — Content Only & Hero Preview",
            caption:
              "Animate set to Content Only reveals separate TITLE, BODY, and BUTTON settings (Effect, Duration, Direction, Delay) beside the live storefront preview with the 'Explore the Outdoors' hero and SHOP NOW button.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Reflection",
        body: "The hard part was not adding controls, but showing which ones matter at a given moment: overlay options only make sense with Media Overlay on, and per-element animation only makes sense with Content Only selected. The second lesson was consistency — reusing the same Fonts Picker in Banner Slider and the builder Typography section meant merchants did not have to learn two font flows. Next, I would validate the Tablet and Mobile tabs with realistic copy lengths and test how more than two buttons wrap inside the Boxed and Full Screen formats.",
        images: [],
      },
    ],
  },
  {
    slug: "food-app",
    title: "Food App",
    tag: "UI/UX Teaching · Design System",
    description:
      "A Food App teaching case for learners with low design literacy: user flow and screen states first, then a shared design system, then the full app screens.",
    imgSrc: "/Food app/Home.svg",
    overview:
      "I used a Food App as the teaching case for learners who are new to design. Instead of opening with finished mockups, the lessons move in order: what each screen needs to do and how states connect, then the shared pieces that keep screens consistent — a Poppins type scale, color ramps, icons, button variants, inputs and navigation — and only then the full browsing, cart, checkout and order-tracking screens. This entry collects the 32 files in the folder, from the five design system boards to the 27 app screens.",
    highlights: [
      "Lesson sequence that starts with user flow and screen states instead of polished visuals",
      "Poppins type scale across 12 levels, each shown with four weights plus size, line height and tracking",
      "Five color ramps — Primary, Gray, Warning, Danger, Success — with 11 steps each (50 to 950)",
      "Button component matrix across filled, outlined and icon-only styles, plus social sign-in buttons",
      "Form and navigation pieces: input states, search bar, switch, checkbox, radio, OTP field, bottom navbar and keyboard",
      "Shopping journey from onboarding and password recovery to cart, checkout, bottom sheets, payment success and order tracking",
    ],
    meta: {
      role: "UI/UX Instructor & Mentor",
      platform: "Mobile App",
      year: "2024",
      team: "Solo Instructor",
      status: "Completed",
      productLink: "",
    },
    problem:
      "Learners with low design literacy tend to judge design by how finished a screen looks. They pick fonts and colors before they can explain what a screen is for, which states it needs, or what happens when a password does not match. Starting with the Food App's account flow — login, register, forgot password, mailbox check, OTP, new password with its error state, and reset success — gave them a small, familiar flow where every screen has a clear job and a visible next step.",
    solution:
      "I split the teaching into three layers. First, user flow and states: each account screen is explained through its purpose, its inputs, its error and success states, and the screen it leads to. Second, design system building blocks: the Typography board defines Poppins across 12 levels with four weights; the Colors board sets Primary, Gray, Warning, Danger and Success ramps from 50 to 950; Icons groups bold, outline and social marks; Button Components shows the button matrix; Other Components covers input fields, search bar, switch, checkbox, radio button, OTP input, header page, navbar, keyboard and status bar. Third, the Food App screens apply those pieces across discovery, restaurant lists, dish detail, cart, checkout, the address, payment and voucher bottom sheets, payment success, order tracking and profile.",
    result:
      "The finished set covers the full Food App journey — splash and onboarding, authentication and password recovery, home and discovery, categories and favorites, restaurant and dish detail, cart, checkout with bottom sheets, payment success, order list and tracking, and profile editing. For learners, the sequence shows how a small set of type, color, icon and component rules carries through every screen. The screens use placeholder food imagery and sample copy as teaching content, so the focus stays on structure and consistency rather than final content.",
    notes:
      "Teaching case study for learners with low design literacy. All 32 files in public/Food app are included: five design system boards and 27 mobile app screens (393 × 852 frames). Screens use placeholder food imagery and sample data (Josephin, Warung Mak Beng, voucher weekendsale25, order dates in 2024) as exercise content. No program name, class size, dates or learner outcomes are documented in the files.",
    showcase: [
      "/Food app/Splashscreen.svg",
      "/Food app/Onboarding 1.svg",
      "/Food app/Onboarding 2.svg",
      "/Food app/Login.svg",
      "/Food app/Register.svg",
      "/Food app/Forgot Password.svg",
      "/Food app/Link Forgot Password.svg",
      "/Food app/OTP Verification.svg",
      "/Food app/New Password.svg",
      "/Food app/Reset Password Success.svg",
      "/Food app/1. Typography.svg",
      "/Food app/2. Colors.svg",
      "/Food app/3. Icons.svg",
      "/Food app/4. Button Components.svg",
      "/Food app/5. Other Components.svg",
      "/Food app/Home.svg",
      "/Food app/Discover.svg",
      "/Food app/Categories.svg",
      "/Food app/Favorite.svg",
      "/Food app/List Restaurants.svg",
      "/Food app/Detail Restaurants.svg",
      "/Food app/Detail Food.svg",
      "/Food app/List Cart.svg",
      "/Food app/Detail Checkout.svg",
      "/Food app/Bottomsheet Change Address 1.svg",
      "/Food app/Bottomsheet Payment Method 3.svg",
      "/Food app/Bottomsheet Voucher 2.svg",
      "/Food app/Payment Success.svg",
      "/Food app/Food Order.svg",
      "/Food app/Detail Food Order.svg",
      "/Food app/Profile.svg",
      "/Food app/Edit Profile.svg",
    ],
    milestones: [
      {
        id: "context",
        title: "Context — A Food App as a Teaching Case",
        body: "I teach learners who are new to design, so the Food App had to feel familiar before it became a design exercise. The first files in the folder are the launch screens: the splash screen, where the brand and loading state are set, and the two onboarding pages that introduce the app and its Indonesian food focus. These give a beginner the first lesson — a screen has a purpose and a next step — without visual polish hiding that purpose.",
        images: [
          {
            src: "/Food app/Splashscreen.svg",
            label: "Splashscreen — Brand & Loading State",
            caption:
              "The entry frame: the Food App wordmark and a single progress bar. Learners use it to see how a loading state is handled before the app or its content is ready.",
          },
          {
            src: "/Food app/Onboarding 1.svg",
            label: "Onboarding 1 — Welcome to Food App",
            caption:
              "First onboarding page with a food bowl photo, the line 'Bring the taste of Indonesian food right to your doorstep!', a three-dot page indicator and a Next button. It states the app's value in one sentence and one action.",
          },
          {
            src: "/Food app/Onboarding 2.svg",
            label: "Onboarding 2 — Explore Indonesian Specialties",
            caption:
              "Second onboarding page introducing 'Explore Indonesian Specialties' and the line 'Discover a variety of delicious and authentic dishes that will pamper your tongue', ending with 'Let's get started!' to enter the app.",
          },
        ],
      },
      {
        id: "problem",
        title: "Problem — Learners Want Final Screens Before Flow & States",
        body: "The main obstacle is not visual taste — it is the habit of jumping straight to the final screen. Beginners often cannot say what a screen is for, what happens when input is wrong, or where the user goes next. I used the account flow as the first working example because everyone has logged in somewhere. Each screen is small, the steps connect in one direction, and error and success states appear in plain sight.",
        images: [
          {
            src: "/Food app/Login.svg",
            label: "Login — Primary Entry",
            caption:
              "Login Account screen with email and password fields, a primary Login button, Google, Apple and Facebook sign-in options, and a link to Register. It shows learners how one screen carries a primary action, secondary options and a cross-link.",
          },
          {
            src: "/Food app/Register.svg",
            label: "Register — Creating an Account",
            caption:
              "Register Account screen with email and password fields, the same social sign-in list, and the terms note at the bottom. Learners compare it with Login to see what stays the same and what changes.",
          },
          {
            src: "/Food app/Forgot Password.svg",
            label: "Forgot Password — Email Input State",
            caption:
              "Forgot your password? screen with one email field in focus and a Send Email button at the bottom. It is an example of removing everything that is not needed for a single task.",
          },
          {
            src: "/Food app/Link Forgot Password.svg",
            label: "Check Your Mailbox — Next-Step Clarity",
            caption:
              "Mailbox confirmation screen with a masked email address, Re-send Email and Call Center buttons. Learners see how a completion state explains what happens next instead of leaving the user at a dead end.",
          },
          {
            src: "/Food app/OTP Verification.svg",
            label: "OTP Verification — Code Input & Timer",
            caption:
              "Verification screen with six OTP boxes, a 00:59 countdown, Verify and Resend OTP actions, and the numeric keyboard. It shows how a field, its timer and its fallback action stay in one view.",
          },
          {
            src: "/Food app/New Password.svg",
            label: "New Password — Error State in Context",
            caption:
              "Create new password screen with an inline error message, 'The password confirmation doesn't match!', under the confirmation field. This is the state learners most often skip: the screen explains the error and keeps the user on the same path.",
          },
          {
            src: "/Food app/Reset Password Success.svg",
            label: "Reset Password Success — Confirmed Completion",
            caption:
              "Success screen with a thumbs-up illustration, a short confirmation and one Go to Login button. It closes the flow with a single, clear route back to the start.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Design Decision — Teaching Consistency Through System Foundations",
        body: "Before learners open a single app screen, they build the parts that make screens agree with each other. The five boards in this stage move from the most basic choice to the most composed: type, color, icons, buttons, then the remaining form and navigation components. Each board names its rules — a 12-level type scale, color ramps with numbered steps and hex values, button widths and styles, input and error variants — so learners can point to a rule instead of guessing what 'consistent' means. Reuse is the theme: the same button matrix and input states return in every later screen.",
        images: [
          {
            src: "/Food app/1. Typography.svg",
            label: "Typography — Poppins Type Scale",
            caption:
              "Typography board built on Poppins, with Display xl, Display lg, h1–h5, Body text 1–4 and Micro. Each level lists font size, line height and tracking, and is shown in Regular, Medium, Semi-Bold and Bold.",
          },
          {
            src: "/Food app/2. Colors.svg",
            label: "Colors — Five Ramps, 11 Steps Each",
            caption:
              "Color board with Primary, Gray, Warning, Danger and Success ramps from 50 to 950, each swatch labelled with its step and hex value. Learners pick a role and a step instead of inventing a new color for each screen.",
          },
          {
            src: "/Food app/3. Icons.svg",
            label: "Icons — Bold, Outline & Social Sets",
            caption:
              "Icon board split into Bold Icons, Outline Icons and Social Media Icons (Google, Facebook, Apple). Marks are grouped by use so learners know which style belongs in navigation, actions and sign-in buttons.",
          },
          {
            src: "/Food app/4. Button Components.svg",
            label: "Button Components — Variant Matrix & Social Buttons",
            caption:
              "Button matrix across several widths and filled, outlined and icon-only styles in the core colors, plus the Social Media Buttons list (Register with Email, Google, Apple, Facebook). Learners see that a button is a set of variants, not one drawing.",
          },
          {
            src: "/Food app/5. Other Components.svg",
            label: "Other Components — Inputs, Navigation & Keyboard",
            caption:
              "Remaining components in one board: Input Field and Search Bar with default, focus, filled and error states, Switch, Checkbox, Radio Button, Navbar with active states, Header Page, Keyboard, Status Bar & Home Indicator, and OTP Input Field.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Final Design — Applying the System to Food App Screens",
        body: "With the foundations in place, the next step turns the rules into real screens. The browsing flow is a good teaching set because it repeats the same patterns: a search bar, food cards with image, name, rating, price and discount, category chips, and a bottom navbar that marks the active tab. Learners see the Typography, Colors, Icons and Other Components boards again in context, and can trace each food card back to the system instead of treating it as a one-off drawing.",
        images: [
          {
            src: "/Food app/Home.svg",
            label: "Home — Hero, Search & Recommendations",
            caption:
              "Home screen with the 'Grab Our Exclusive Food Discounts Now!' hero, search bar, Rice, Snacks, Drinks and More category chips, Recommended For You and Near You rows of food cards, and the bottom navbar with Home active.",
          },
          {
            src: "/Food app/Discover.svg",
            label: "Discover — Search, Top Rated & Restaurants",
            caption:
              "Discover screen with a search field, the 'Order your favorite food!' banner with a discount line, Top Rated Food cards and a Restaurants row, using the same card and navbar patterns as Home.",
          },
          {
            src: "/Food app/Categories.svg",
            label: "Categories — Rice Listing",
            caption:
              "Category listing for Rice: a two-column grid of food cards with placeholder image, name, restaurant, rating, price and discounted price. Learners see how one card variant repeats to build a full screen.",
          },
          {
            src: "/Food app/Favorite.svg",
            label: "Favorite — Saved Food Grid",
            caption:
              "Favorite screen with a search bar and the same food card grid, applied to saved dishes. It shows that a new screen can be assembled from existing components rather than a new layout.",
          },
          {
            src: "/Food app/List Restaurants.svg",
            label: "Restaurants — Near You & All Restaurants",
            caption:
              "Restaurants list with a search bar, horizontal Near You cards with distance and rating, and an All Restaurants list with location, rating and distance. It teaches the difference between browsing by dish and browsing by place.",
          },
          {
            src: "/Food app/Detail Restaurants.svg",
            label: "Restaurant Detail — Warung Mak Beng Menu",
            caption:
              "Restaurant detail screen for Warung Mak Beng with a hero area, category chips (All Menu, Rice, Drinks, Snacks, Bundle), menu rows with Add buttons and a Buy Now action. It shows how a menu lets users add items without leaving the restaurant page.",
          },
          {
            src: "/Food app/Detail Food.svg",
            label: "Food Detail — Nasi Rames",
            caption:
              "Food detail screen for Nasi Rames with a food photo, rating, price, description, quantity stepper and Buy Now button. Learners trace how the quantity control from Other Components becomes a working decision point.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Result — Full Ordering Journey & Final Teaching Output",
        body: "The last group shows the screens where decisions carry consequences: cart selection, checkout, bottom sheets for address, payment and vouchers, payment success, order tracking and the profile area. These screens are the proof that the earlier rules hold — the same buttons, input states, cards and navbar appear under more pressure, with prices, status timelines and selections. For learners, the set closes the loop between a design system and a working product flow, and gives a realistic reference for how many states one feature carries.",
        images: [
          {
            src: "/Food app/List Cart.svg",
            label: "My Cart — Item Selection & Quantity",
            caption:
              "My Cart screen with checkboxes, quantity steppers, item prices, a Total value and a Checkout button. It shows how selection, price and the main action sit in one place.",
          },
          {
            src: "/Food app/Detail Checkout.svg",
            label: "Checkout — Address, Offer, Payment & Summary",
            caption:
              "Checkout screen with the delivery address card, item list, note field, Use Offer and Payment Method rows, and a price summary ending in $11.25 with a Checkout button. Voucher, address and payment choices appear as rows that open into bottom sheets.",
          },
          {
            src: "/Food app/Bottomsheet Change Address 1.svg",
            label: "Bottom Sheet — Select Delivery Address",
            caption:
              "Select Delivery Address bottom sheet over the dimmed Checkout screen: the current address is marked, other addresses follow with Edit Address, and Add Delivery Address and Confirm Delivery Address close the sheet. It teaches layered decisions that keep the page underneath in view.",
          },
          {
            src: "/Food app/Bottomsheet Payment Method 3.svg",
            label: "Bottom Sheet — Select Payment Method",
            caption:
              "Select Payment Method bottom sheet with CASH, BANK TRANSFER and DEBIT CARD options, the selected method marked with a check, and Add Payment Method and Confirm Payment Method actions.",
          },
          {
            src: "/Food app/Bottomsheet Voucher 2.svg",
            label: "Bottom Sheet — Use Offer",
            caption:
              "Use Offer bottom sheet with a voucher search field, a list of weekendsale25 offers (25% off up to $4, valid until 26 August 2024) and an Apply Offer button. Learners see how repeated list items pair with one clear action.",
          },
          {
            src: "/Food app/Payment Success.svg",
            label: "Payment Success — Order Confirmation",
            caption:
              "Payment Success screen with a check illustration and the message that the order was created and will be prepared soon. It is a plain completion state with no clutter.",
          },
          {
            src: "/Food app/Food Order.svg",
            label: "Food Order — Order History & Status Badges",
            caption:
              "Order list with Date and Status filters, Today sections, status badges (Order is being delivered, Completed), item count, price and a Detail link, plus the bottom navbar with Food Order active.",
          },
          {
            src: "/Food app/Detail Food Order.svg",
            label: "Detail Food Order — Map, Timeline & Receipt",
            caption:
              "Order detail screen with a route map, a four-step status timeline (received and processed, being packed, delivered, received), date, invoice, payment method, driver, delivery address, items and totals. It is the most information-dense screen in the set, built from the same type and spacing system.",
          },
          {
            src: "/Food app/Profile.svg",
            label: "Profile — Account Menu",
            caption:
              "Profile screen with the user name and email, a menu of Notifications, Edit Profile, Payment, Settings, Help Center, Privacy Policy and Logout rows, and the bottom navbar with Profile active.",
          },
          {
            src: "/Food app/Edit Profile.svg",
            label: "Edit Profile — Form States",
            caption:
              "Edit Profile screen with avatar, Full Name, Email and Phone Number fields, and Save Changes and Cancel buttons. It shows how the input components and button variants combine into a standard form.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Reflection",
        body: "Teaching design to learners with low design literacy is mostly a job of sequencing. The Food App worked as a case because each layer could be introduced on its own — flow first, then the system pieces, then the screens — and every new layer reused something already learned. Simplifying the lessons did not mean lowering the standard: the screens still include error states, placeholder image frames, bottom sheets and dense order details. What I would improve next is showing the working files behind these boards (Figma components, variants and auto layout) alongside the exports, so learners can see how the system is assembled, not only its result. I would also add exercises that ask learners to extend the app with a new screen using only the existing components, which would test whether the rules are clear enough to apply without help.",
        images: [],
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
