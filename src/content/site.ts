// All site copy lives here, taken word for word from the design canvas
// ("Max Nkosi site concept: Design Generalist", Dec 9 2026). Text in
// [SQUARE BRACKETS] is a placeholder in the design itself: replace it here
// once the design gives the real copy.

export const SITE_URL = "https://maxnkosi.com";

export const site = {
  name: "Max Nkosi",
  title: "Max Nkosi, Design Generalist",
  jobTitle: "Design generalist",
  handle: "@maxnkosi_",
  email: "max@maxnkosi.com",
  copyright: "© 2026 Max Nkosi",
} as const;

export const intro = {
  headline: "Design Generalist.",
  bio: "I'm a design generalist living in Johannesburg. For ten years I've moved between product, interface and brand work, because what matters to me is whether something works for the person using it, not which discipline it belongs to. I think by making: sketch, build, test, repeat.",
} as const;

export const contact = {
  headline: "Let's make the next one.",
  line: "Let's talk.",
  links: [
    { label: "Instagram", href: "https://www.instagram.com/maxnkosi_" },
    { label: "TikTok", href: "https://www.tiktok.com/@maxnkosi_" },
    { label: "YouTube", href: "https://www.youtube.com/@maxnkosi_" },
    { label: "GitHub", href: "https://github.com/maxnkosi" },
  ],
} as const;

/** The contact page (/contact). Rows are label, value and optional link. */
export const contactPage = {
  headline: "Let's make the next one.",
  line: "Let's talk.",
  rows: [
    { label: "Email", value: "max@maxnkosi.com", href: "mailto:max@maxnkosi.com" },
    { label: "Phone", value: "060 613 8179", href: "tel:+27606138179" },
    { label: "Instagram", value: "@maxnkosi_", href: "https://www.instagram.com/maxnkosi_" },
    { label: "TikTok", value: "@maxnkosi_", href: "https://www.tiktok.com/@maxnkosi_" },
    { label: "YouTube", value: "@maxnkosi_", href: "https://www.youtube.com/@maxnkosi_" },
    { label: "LinkedIn", value: "Makabongwe Hlomendlini", href: "https://www.linkedin.com/in/makabongwe-hlomendlini-764b8911b/" },
    { label: "GitHub", value: "maxnkosi", href: "https://github.com/maxnkosi" },
    { label: "Location", value: "Johannesburg GP, South Africa" },
  ] as { label: string; value: string; href?: string }[],
} as const;

/** Meta description for the home page. */
export const homeDescription =
  "Max Nkosi is a design generalist in Johannesburg.";

/** Meta description for the About page: third person, so search results name Max (the bio on the page is first person). */
export const aboutDescription =
  "Max Nkosi is a design generalist living in Johannesburg. For ten years he has moved between product, interface and brand work, because what matters to him is whether something works for the person using it, not which discipline it belongs to. He thinks by making: sketch, build, test, repeat.";

// ---------------------------------------------------------------------------
// Projects: the work grid, two per row. See README "Adding a project".
// ---------------------------------------------------------------------------

export type Project = {
  /** Generic project page at /projects/[slug] (canvas 1797084639-5550). */
  slug?: string;
  /** Shown as the card heading. */
  name: string;
  /** Optional wordmark, a file in src/design/brand/ (used instead of the name). */
  wordmark?: string;
  role: string;
  /** Project category, shown top right on the card. Placeholder until Max supplies it. */
  category?: string;
  /** Bottom-left line on the card (the product name since canvas 1797093225-a125). */
  summary: string;
  /** Project-page lead; falls back to summary. */
  lead?: string;
  year: string;
  /** Key of an image in assets/projects/ (file name without extension). */
  image?: string;
  imageAlt?: string;
  /** CSS object-position for the image inside the card. */
  imagePosition?: string;
  /** Image cards: dark text and logo in the top bar (the image is light there). */
  darkTop?: boolean;
  /** Image cards: dark text at the bottom, with the lightened blur (the image is light there). */
  darkBottom?: boolean;
  /** Image cards: darken the blur under white text where the image bottom is light. */
  darkenBlur?: boolean;
  /** Taller progressive blur (38% instead of 19%), Wetility only (canvas 1797123147-30a4). */
  tallBlur?: boolean;
  /** Live HTML thumbnail shown over the image, from public/embeds. */
  embed?: { src: string; title: string; /** The embed draws its own top bar and text: hide the card's. */ ownChrome?: boolean; /** Clicks inside this selector stay in the embed instead of opening href. */ pass?: string; /** CSS injected into the embed. */ css?: string; /** Logo SVG that replaces the embed's title text. */ titleLogo?: string };
  /** Show the "Explore" button on the card (no action until project pages exist). */
  explore?: boolean;
  /**
   * All projects filter keys (canvas 1797060075-cf7e): engineering (Brand design),
   * systems, prototyping, business, product. KUDUSURE's Brand design key and the
   * empty lists for VW Polo and uQiqa still need Max to confirm.
   */
  cats?: string[];
  /** false: shown on /projects only, not in the home grid (canvas 1797092859-ce0c). */
  home?: boolean;
  /** Project page this card opens (whole card, Explore button and clicks in the live embed). */
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "wetility", href: "/projects/wetility", name: "Wetility", cats: ["systems"],
    wordmark: "wetility",
    tallBlur: true,
    role: "Product Designer",
    category: "Website case study",
    summary: "Wetility", lead: "[ONE LINE ABOUT WETILITY]",
    year: "2025",
    image: "wetility",
    imageAlt: "Wetility project screen",
    darkTop: true,
    darkBottom: true,
  },
  {
    slug: "n1-ai-controller", href: "/projects/n1-ai-controller", name: "N1 AI controller", cats: ["product"],
    wordmark: "normol",
    role: "Product Designer",
    category: "Product design",
    summary: "[ONE LINE ABOUT N1 AI CONTROLLER]",
    year: "2026",
    image: "n1-ai-controller",
    imageAlt: "N1 AI controller project image",
    embed: { titleLogo: "/logos/n1-wordmark.svg", src: "/embeds/n1-thumbnail.html?embed", title: "N1 AI controller, live card", ownChrome: true },
  },
  {
    name: "Audi eTron", cats: ["prototyping"],
    wordmark: "audi",
    role: "UX/UI Designer",
    category: "HMI design concept",
    summary: "Audi e-tron HMI", lead: "[ONE LINE ABOUT AUDI ETRON]",
    year: "2023",
    image: "audi-etron",
    imageAlt: "Audi eTron project image",
    embed: { src: "/embeds/audi-hmi.html", title: "Audi e-tron HMI, live instrument cluster" },
    explore: true,
    href: "/projects/audi-e-tron-hmi",
  },
  {
    name: "Capitec Bank App", cats: ["systems"],
    wordmark: "capitec",
    role: "UX/UI Designer",
    category: "App design case study",
    summary: "Capitec Bank App", lead: "[ONE LINE ABOUT CAPITEC BANK APP]",
    year: "2023",
    image: "capitec",
    imageAlt: "Capitec Bank App project image",
    darkTop: true,
    darkBottom: true,
  },
  {
    name: "KUDUSURE", cats: ["business", "engineering"],
    wordmark: "kudusure",
    role: "Brand Designer",
    category: "Brand identity",
    summary: "[ONE LINE ABOUT KUDUSURE]",
    year: "2026",
    image: "kudusure",
    imageAlt: "KUDUSURE project image",
    // Max's live thumbnail draws its own title, labels and text (canvas 1797063816-2cb7).
    embed: { titleLogo: "/logos/kudusure-lockup.svg", src: "/embeds/kudusure-thumbnail.html?embed", title: "KUDUSURE brand identity, live thumbnail", ownChrome: true, pass: ".mark" },
    href: "/projects/kudusure",
  },
  // ALTA package (Dec 28 2026). Role, "self-initiated concept" and the page text are not confirmed by Max yet.
  {
    slug: "alta-submersible", href: "/projects/alta-submersible", name: "ALTA", cats: ["product", "engineering"],
    home: false,
    wordmark: "alta",
    role: "Industrial Designer",
    category: "Product design",
    summary: "Uncrewed submersible concept", lead: "A concept for a fast, uncrewed, fully submersible research vehicle shaped like a manta ray, designed as a detailed industrial product.",
    year: "2026",
    image: "alta-submersible",
    imageAlt: "ALTA in matte black seen from directly above on a light grey studio floor, set to the right of the frame.",
    darkTop: true,
    darkBottom: true,
  },
  {
    name: "Grandeur Gin", cats: ["product"],
    role: "Product Designer",
    category: "Redesign",
    summary: "Grandeur Gin", lead: "[ONE LINE ABOUT GRANDEUR GIN]",
    year: "2022",
    image: "grandeur-gin",
    imageAlt: "Grandeur Gin project image",
  },
  {
    name: "VW Polo", cats: ["photography"],
    wordmark: "volkswagen",
    role: "Photographer / Creative Director",
    category: "Product photography",
    summary: "VW Polo", lead: "[ONE LINE ABOUT VW POLO]",
    year: "2021",
    image: "vw-polo",
    imageAlt: "VW Polo product photo",
  },
  {
    name: "AC Wines", cats: ["product"],
    role: "Product Designer",
    category: "Product design",
    summary: "AC Wines", lead: "[ONE LINE ABOUT AC WINES]",
    year: "2022",
    image: "ac-wines",
    imageAlt: "AC Wines project image",
    darkenBlur: true,
  },
  {
    name: "uQiqa", cats: ["art"],
    role: "Artist / Painter",
    category: "Artwork",
    summary: "uQiqa", lead: "[ONE LINE ABOUT uQiqa]",
    year: "2022",
    image: "uqiqa",
    imageAlt: "uQiqa project image",
  },
  // Last on /projects (canvas 1797093897-9dc6); hidden on Home.
  { home: false, name: "Skye.ai", cats: ["systems"], role: "UX/UI Designer", category: "Website design", summary: "Skye.ai", lead: "[ONE LINE ABOUT SKYE.AI]", year: "[YEAR]" },
  // At the end of /projects (canvas 1797160945-228c; photo removed, canvas 1797238827-ca5e); Max is Product Designer. Currency Stream is held until Max fills it in.
  {
    home: false, name: "Imali", cats: [], role: "Product Designer", category: "App design case study",
    summary: "Imali", lead: "[ONE LINE ABOUT IMALI]", year: "[YEAR]",
  },
];

// ---------------------------------------------------------------------------
// Disciplines: the five line drawings in the hero and footer bands. Each one
// opens its own page.
// ---------------------------------------------------------------------------

export type Discipline = {
  slug: string;
  /** File in public/drawings/ (without .svg) */
  drawing: string;
  /** Hero stage only, when it differs from `drawing` */
  heroDrawing?: string;
  title: string;
  description: string;
  practices: string[];
  /** Files in src/design/icons/, with their display names. */
  tools: { icon: string; name: string }[];
  /** Project names (matching the work cards) shown in the Related projects row; a string is a placeholder. */
  projects: string[] | string;
};

export const disciplines: Discipline[] = [
  // Order and titles mirror canvas 1797055530-2991. Slugs stay as they were (the canvas keeps its
  // route ids); the Brand and Product body copy is unchanged until Max rewrites it.
  {
    slug: "engineering",
    drawing: "engineering",
    heroDrawing: "brand-sheet",
    title: "Brand design",
    description:
      "Identity systems built to outlast the launch, backed by ten years across product, interface and brand. Mark, colour, type and motion are defined as rules and design tokens, so the brand stays consistent from signage to software. New products, channels and screens plug into the same system.",
    practices: ["Identity systems with motion built in", "Design tokens shared by brand and product", "Guidelines that scale to new products and teams"],
    tools: [
      { icon: "affinity", name: "Affinity" },
      { icon: "figma", name: "Figma family" },
      { icon: "procreate", name: "Procreate" },
      { icon: "autodesk-sketchbook", name: "Autodesk Sketchbook" },
      { icon: "claude", name: "Claude" },
      { icon: "blender", name: "Blender" },
      { icon: "notion", name: "Notion" },
    ],
    // KUDUSURE here is pending Max's confirmation (canvas 1797059210-e3f7).
    projects: ["KUDUSURE", "ALTA"],
  },
  {
    slug: "systems-design",
    drawing: "interaction",
    title: "Interaction design",
    description:
      "Interaction design sets out how a product responds to the person using it. It covers states, gestures, feedback and motion timing, and makes each response clear enough to build and to test.",
    practices: ["Flows, states and edge cases", "Gestures, feedback and motion timing", "Component states and interaction rules"],
    tools: [
      { icon: "affinity", name: "Affinity" },
      { icon: "figma", name: "Figma family" },
      { icon: "notion", name: "Notion" },
      { icon: "github", name: "GitHub" },
      { icon: "rive", name: "Rive" },
      { icon: "blender", name: "Blender" },
      { icon: "claude", name: "Claude" },
      { icon: "chatgpt", name: "ChatGPT" },
    ],
    projects: ["Wetility", "Capitec Bank App", "Skye.ai"],
  },
  {
    slug: "prototyping",
    drawing: "prototyping",
    title: "Prototyping",
    description:
      "Prototyping makes an idea testable before it is built in full. It covers quick working versions of a product, on screen or in hardware, used to check the idea with real people.",
    practices: ["Clickable and coded prototypes", "Hardware and electronics mock-ups", "Testing and iteration"],
    tools: [
      { icon: "figma", name: "Figma" },
      { icon: "blender", name: "Blender" },
      { icon: "shapr3d", name: "Shapr3D" },
      { icon: "affinity", name: "Affinity" },
      { icon: "claude", name: "Claude" },
      { icon: "xcode", name: "Xcode" },
      { icon: "autocad", name: "AutoCAD" },
      { icon: "cinema-4d", name: "Cinema 4D" },
    ],
    projects: ["Audi eTron"],
  },
  {
    slug: "business-design",
    drawing: "business",
    title: "Business design",
    description:
      "Business design tests whether a product can pay for itself. It covers who the customer is, what they will pay for, what it costs to deliver and how the product grows.",
    practices: ["Business model and value proposition", "Pricing and unit costs", "Growth and channels"],
    tools: [
      { icon: "figma", name: "Figma" },
      { icon: "google-workspace", name: "Google Workspace" },
      { icon: "notion", name: "Notion" },
      { icon: "obsidian", name: "Obsidian" },
      { icon: "anytype", name: "Anytype" },
      { icon: "claude", name: "Claude" },
    ],
    projects: ["KUDUSURE"],
  },
  {
    slug: "3d-product",
    drawing: "product",
    heroDrawing: "product-hero",
    title: "Product design",
    description:
      "3D product work shows a product as a physical object before it exists. It covers modelling the parts, fitting them together and rendering the result for review or launch.",
    practices: ["Part and assembly modelling", "Exploded and section views", "Renders and animation"],
    tools: [
      { icon: "figma", name: "Figma" },
      { icon: "blender", name: "Blender" },
      { icon: "shapr3d", name: "Shapr3D" },
      { icon: "affinity", name: "Affinity" },
      { icon: "claude", name: "Claude" },
      { icon: "rive", name: "Rive" },
      { icon: "cinema-4d", name: "Cinema 4D" },
      { icon: "procreate", name: "Procreate" },
      { icon: "autodesk-sketchbook", name: "Autodesk Sketchbook" },
      { icon: "notion", name: "Notion" },
      { icon: "xcode", name: "Xcode" },
      { icon: "autocad", name: "AutoCAD" },
    ],
    projects: ["N1 AI controller", "ALTA", "Grandeur Gin", "AC Wines"],
  },
];

/** Audi e-tron HMI project page (canvas 1797047014-0830, section data-d="audi"). */
export const audiPage = {
  slug: "audi-e-tron-hmi",
  title: "Audi e-tron HMI",
  lead: "A live EV cluster, built in HTML.",
  meta: [
    { label: "Category", value: "Automotive HMI" },
    { label: "Scope", value: "Concept, motion and prototype" },
    { label: "Role", value: "UX/UI Designer" },
    { label: "Year", value: "2023" },
  ],
  poster: "audi-etron",
  embed: { src: "/embeds/audi-hmi-cluster.html", title: "Audi e-tron HMI cluster, live prototype" },
  hint: "Live prototype. Press Start to switch the car on, then hold the pedals (or the up and down arrow keys) to accelerate and brake. Switch between the Drive, Map, Media and Drive Mode views; Drive Mode has Eco, Comfort and Sport.",
  // Max's finished mockup boards (canvas 1797058127-7f0e), served as-is from public/projects/audi/.
  boards: [
    { src: "/projects/audi/audi-etron-hud-02-cabin.webp", alt: "Board: Only what the road needs. The cluster in Comfort mode at 187 km/h, seen over the steering wheel rim." },
    { src: "/projects/audi/audi-etron-hud-03-wake.webp", alt: "Board: It wakes in white. The cluster going from Wake to Self-check to Ready." },
    { src: "/projects/audi/audi-etron-hud-04-modes.webp", alt: "Board: Three tempers. One face. The cluster in Sport, Comfort and Eco, stacked." },
    { src: "/projects/audi/audi-etron-hud-05-sport.webp", alt: "Board: It does not raise its voice. The cluster in Sport mode at 269 km/h." },
    { src: "/projects/audi/audi-etron-hud-06-map.webp", alt: "Board: It knows the street. The cluster in Comfort mode with a street map drawn between the dials." },
    { src: "/projects/audi/audi-etron-hud-07-media.webp", alt: "Board: Music, between the dials. The cluster showing the track playing, with its cover, title and progress line." },
    { src: "/projects/audi/audi-etron-hud-08-sport-mode.webp", alt: "Board: Everything it has, at a glance. The Sport Mode view with G-force, battery and motor temperature, launch status and live power." },
    { src: "/projects/audi/audi-etron-hud-09-warning-lamps.webp", alt: "Board: Every lamp, once. The cluster at rest with the full set of warning lamps lit." },
  ],
  sections: [
    { heading: "Brief", body: "[THE BRIEF]" },
    { heading: "Process", body: "[PROCESS NOTES]" },
    { heading: "Outcome", body: "[OUTCOME]" },
  ],
};

// KUDUSURE project page (canvas 1797064524-f2bf). Boards are 3840x2560, served as-is.
export const kudusurePage = {
  slug: "kudusure",
  title: "KUDUSURE",
  lead: "A brand mark, built live in HTML.",
  meta: [
    { label: "Category", value: "Brand identity" },
    { label: "Scope", value: "Brand identity and motion" },
    { label: "Role", value: "Brand Designer" },
    { label: "Year", value: "2026" },
  ],
  /** Board 01 is live (canvas 1797064621-6ae6): the card thumbnail over the board as its poster. */
  live: { src: "/embeds/kudusure-thumbnail.html?embed", title: "KUDUSURE live logo. Click the K to flip the colourway." },
  /** Canvas 1797064836-8a2f: board 01 drops the thumbnail's text and scrims and lets the
   *  band's contour field (a second, decorative copy of the embed) show through. */
  liveCss:
    ".scrim,.card-top,.card-body,.hint{display:none!important}html,body,.card,.scene.teal{background:transparent!important}.scene.teal .topo{visibility:hidden}",
  fieldCss: ".scrim,.card-top,.card-body,.hint,.mark,.word{display:none!important}",
  boards: [
    { src: "/projects/kudusure/kudusure-01-main.webp", alt: "Board 01 Kudusure. The Kudusure lockup in lime on deep teal." },
    { src: "/projects/kudusure/kudusure-02-mark.webp", alt: "Board 02 The mark. Three shapes, one K: a square, a comma and a chevron." },
    { src: "/projects/kudusure/kudusure-03-colour.webp", alt: "Board 03 Colour. Deep teal #0C4651 and lime #E6FF2A." },
    { src: "/projects/kudusure/kudusure-04-paper.webp", alt: "Board 04 On paper. Letterhead and business card." },
    { src: "/projects/kudusure/kudusure-05-wear.webp", alt: "Board 05 Worn. Caps, tumblers and a polo shirt." },
    { src: "/projects/kudusure/kudusure-06-street.webp", alt: "Board 06 On the street. Lime lettering on a brick wall and an embroidered patch." },
    { src: "/projects/kudusure/kudusure-07-social.webp", alt: "Board 07 In the feed. Social posts that carry the K." },
  ],
  sections: [
    { heading: "Brief", body: "[THE BRIEF]" },
    { heading: "Process", body: "[PROCESS NOTES]" },
    { heading: "Outcome", body: "[OUTCOME]" },
  ],
};

// Generic project pages (canvas 1797084639-5550): everything comes from the card or is a placeholder.
export const projectPageSections = [
  { heading: "Brief", body: "[THE BRIEF]" },
  { heading: "Process", body: "[PROCESS NOTES]" },
  { heading: "Outcome", body: "[OUTCOME]" },
];

/** Home card order (canvas 1797093521-87b8): KUDUSURE and Capitec swap places on Home only; /projects keeps the list order. */
export const homeOrder = ["Wetility", "N1 AI controller", "Audi eTron", "KUDUSURE", "Capitec Bank App", "Grandeur Gin", "VW Polo", "AC Wines", "uQiqa"];
/** Home shows only the first six (canvas 1797149755-4840, 1797149862-4e0a); the rest stay on /projects. */
export const homeProjects = homeOrder
  .map((n) => projects.find((p) => p.name === n)!)
  .filter((p) => p && p.home !== false)
  .slice(0, 6);

/** Extras for generic project pages (canvas 1797092859-ce0c). With boards, the cover and the
 *  [PROJECT IMAGES] box are dropped. Boards are 3840x2560, served as-is. */
export const projectPageExtras: Record<string, {
  /** hero: full width behind the navigation, wordmark, line and details (2560x1080 loop) instead of a 16:9 stage under them.
   *  pill: left out when the embed has its own Play button. */
  stage?: { src: string; title: string; css: string; pill?: string; hint?: string; hero?: { wordmark: string; line: string } };
  /** Scope line and Brief / Process / Outcome text for this page. */
  scope?: string;
  sections?: { heading: string; body: string }[];
  /** live: a same-origin 1920x1280 HTML board drawn over the webp poster (canvas 1797093388-779d). */
  boards?: { src: string; alt: string; live?: string; /** Pixel height at 3840 wide; 2560 when left out. */ height?: number }[];
}> = {
  "n1-ai-controller": {
    stage: {
      src: "/embeds/n1-live.html",
      title: "N1 AI controller, interactive model",
      css: ".bar-top{display:none !important}",
      pill: "Interactive model · Click the knob",
      hint: "Live model. Click the knob to approve the waiting agent and the keys to switch views. Click inside, then scroll or use the arrow keys to turn the knob.",
    },
    boards: [
      { src: "/projects/n1/n1-01-main.webp", alt: "Board: N1. A desk controller for your AI agents." },
      { src: "/projects/n1/n1-02-layout.webp", alt: "Board: One knob, six keys, one screen. The N1 seen from above." },
      { src: "/projects/n1/n1-03-glance.webp", alt: "Board: Who needs you, at a glance. Close-ups of the side screen and the knob display." },
      { src: "/projects/n1/n1-04-metal.webp", alt: "Board: Brushed metal, soft edges. Two angles on the aluminium body." },
      { src: "/projects/n1/n1-05-profile.webp", alt: "Board: Low on the desk. The N1 in profile." },
      { src: "/projects/n1/n1-06-night.webp", alt: "Board: Made for late nights. The white N1 under a single light." },
      { src: "/projects/n1/n1-07-desk.webp", alt: "Board: One cable, then it stays put. The N1 on a desk with its cable." },
      { src: "/projects/n1/n1-08-inside.webp", alt: "Board: How it comes apart. Knob display and encoder, keys, screen, the machined body, the main board and the base." },
      { src: "/projects/n1/n1-09-layers.webp", alt: "Board: Built in layers. Every part drops into the machined body from above." },
      { src: "/projects/n1/n1-10-under.webp", alt: "Board: Finished underneath too. Four feet, hidden screws and the mark on the base." },
    ],
  },
  "alta-submersible": {
    scope: "Uncrewed submersible concept",
    sections: [
      { heading: "Brief", body: "ALTA is a self-initiated concept, not commissioned work. The starting point was a coastal environmental monitoring vehicle shaped like a manta ray. The brief then moved to a fast, uncrewed craft that can float, dive and run at speed, with a seamless exterior that is still serviceable. It had to look deliberate and technical, with hatches, latches and markings that read as a real product." },
      { heading: "Process", body: "The first version was a winged surface craft with folding foils. It was set aside for a second version with no wings, fully submersible and floating at low speed, with a wide delta hull and twin water jets in place of propellers. The hull edges stay curved, tapering and continuous, with full-width hatches and visible fasteners. A rejected first set of marks was redrawn on one grid, with a single stroke width, 0, 45 and 90 degree angles only, and hazard plates in yellow or white. Eleven liveries were then tested, and matte black Stealth and Sand were applied to the full model." },
      { heading: "Outcome", body: "A complete digital model of the second version: a 14 by 10 metre delta submersible with detailed exterior, engine bays, jets and hatch hardware, and a system of marks and eleven liveries. It is shown in studio and sea renders and as a looping animation. Nothing has been built. Early flow simulations put drag above the first paper estimate, so performance figures remain open." },
    ],
    stage: {
      src: "/embeds/alta-live.html",
      title: "ALTA at speed on the sea, day and night loops",
      hero: { wordmark: "alta", line: "Uncrewed submersible concept. 2026." },
      // The hero box is the video's own shape, so the whole picture shows. Phones get a taller crop centred on the craft.
      css: ".stage{max-width:none!important;height:100%;aspect-ratio:auto!important}video{object-fit:cover!important}.hint,#big,.bar{display:none!important}#msg{right:clamp(20px,5vw,56px);bottom:clamp(20px,3vw,40px)}.stage::after{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(4,16,28,.66),rgba(4,16,28,0) min(170px,40%)),linear-gradient(90deg,rgba(4,16,28,.7) 28%,rgba(4,16,28,0) 58%)}@media(max-width:860px){video{object-position:92% 50%}.stage::after{background:linear-gradient(180deg,rgba(4,16,28,.66),rgba(4,16,28,0) min(170px,40%))}}",
    },
    boards: [
      { src: "/projects/alta-submersible/alta-submersible-02-whole-craft.webp", alt: "Board: Whole craft. Manual-style drawing of the whole craft from the rear three-quarter." },
      { src: "/projects/alta-submersible/alta-submersible-03-exploded.webp", alt: "Board: Exploded assembly. Exploded manual-style drawing of the craft." },
      { src: "/projects/alta-submersible/alta-submersible-04-half-section.webp", alt: "Board: Half section. Render of the craft cut away to show the interior." },
      { src: "/projects/alta-submersible/alta-submersible-05-half-section-drawn.webp", alt: "Board: Half section, drawn. Manual-style drawing of the half cutaway." },
      { src: "/projects/alta-submersible/alta-submersible-06-marks.webp", alt: "Board: Livery marks. Two tall close renders of white marks on the matte black skin, one beside an open engine bay and one with a high-voltage plate." },
      { src: "/projects/alta-submersible/alta-submersible-07-hatches.webp", alt: "Board: Hatch hardware. Three tall renders: the nose with its window, a flush latch, and the information plates on the hull." },
      { src: "/projects/alta-submersible/alta-submersible-08-fins.webp", alt: "Board: Jets and tail fins. Two tall renders of the stern, one of a jet and tail fin and one from above." },
      { src: "/projects/alta-submersible/alta-submersible-09-engines.webp", alt: "Board: Engine bays. Two tall renders, an engine bay from above through its glass cover and the hull from the side." },
      { src: "/projects/alta-submersible/alta-submersible-10-engine-bay.webp", alt: "Board: Engine bay, from above. Top view of the engine bays and the central spine." },
      { src: "/projects/alta-submersible/alta-submersible-11-studio-views.webp", alt: "Board: Studio views. Three tall studio renders of the craft: rear three-quarter, from above and from behind." },
      { src: "/projects/alta-submersible/alta-submersible-12-afloat.webp", alt: "Board: Afloat. Render of the craft floating on the sea surface." },
      { src: "/projects/alta-submersible/alta-submersible-13-surface.webp", alt: "Board: On the surface. Three daylight sea renders: the craft from a low rear quarter, the bow, and the stern seen from above with its wake." },
      { src: "/projects/alta-submersible/alta-submersible-14-top-view.webp", alt: "Board: Top view. Top view of the craft on a yellow-marked pad." },
      { src: "/projects/alta-submersible/alta-submersible-15-mark-system.webp", alt: "Board: Mark system. Information tags, hazard plates and the four brand colours." },
      { src: "/projects/alta-submersible/alta-submersible-16-liveries.webp", alt: "Board: Eleven liveries. Eleven liveries of the craft seen from above on a light ground." },
      { src: "/projects/alta-submersible/alta-submersible-17-sand.webp", alt: "Board: Sand livery. Render of the Sand livery on a tiled floor." },
      { src: "/projects/alta-submersible/alta-submersible-18-sand-afloat.webp", alt: "Board: Sand livery, afloat. Render of the Sand livery on the sea." },
    ],
  },
  wetility: {
    boards: [
      { src: "/projects/wetility/wetility-01-wetility.webp", live: "/embeds/wetility/wetility-board-01-wetility.html", alt: "Board: Wetility, website case study, 2025. The design system in layers." },
      { src: "/projects/wetility/wetility-02-system.webp", live: "/embeds/wetility/wetility-board-02-system.html", alt: "Board: One system, two modes. Colour, type and components in light and dark." },
      { src: "/projects/wetility/wetility-03-icons.webp", live: "/embeds/wetility/wetility-board-03-icons.html", alt: "Board: Icons drawn on one grid." },
      { src: "/projects/wetility/wetility-04-navigation.webp", live: "/embeds/wetility/wetility-board-04-navigation.html", alt: "Board: Navigation that knows the roof. Main and secondary navigation." },
      { src: "/projects/wetility/wetility-05-cards.webp", live: "/embeds/wetility/wetility-board-05-cards.html", alt: "Board: Finance you can hold. The wallet and the PACE MONO plan card." },
      { src: "/projects/wetility/wetility-06-selector.webp", live: "/embeds/wetility/wetility-board-06-selector.html", alt: "Board: Power, one tap at a time. The power selector." },
      { src: "/projects/wetility/wetility-07-journey.webp", live: "/embeds/wetility/wetility-board-07-journey.html", alt: "Board: Mobile first, end to end. Five mobile screens." },
      { src: "/projects/wetility/wetility-08-devices.webp", live: "/embeds/wetility/wetility-board-08-devices.html", alt: "Board: One build, every screen. The site on a phone and a laptop." },
      { src: "/projects/wetility/wetility-09-inhand.webp", live: "/embeds/wetility/wetility-board-09-inhand.html", alt: "Board: Designed for the phone it will be bought on. The site in hand." },
    ],
  },
};

// About page (canvas 1797061608-88da). Bracketed values are the canvas's placeholders.
export const aboutPage = {
  rows: [
    { label: "Disciplines", value: "Brand design, Interaction design, Prototyping, Business design, Product design" },
    { label: "Location", value: "Johannesburg GP, South Africa" },
    // One role per line, then the years (canvas 1797122964-0d01).
    {
      label: "Experience",
      value: "Product Designer, UX/UI Designer, Brand Designer, Photographer / Creative Director, Artist / Painter. 10 years XP",
      lines: ["Product Designer", "UX/UI Designer", "Brand Designer", "Photographer / Creative Director", "Artist / Painter"],
      since: "10 years XP",
    },
  ],
};
