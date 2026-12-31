/* ============================================================================
   SITE CONFIG — edit this file first.
   Everything here appears across the whole site.
   ============================================================================ */

export const site = {
  /** Your name or handle. Appears in the nav, footer, page titles and JSON-LD. */
  name: "Cerbis",

  /**
   * Used for the <title> template and the JSON-LD jobTitle. Deliberately not
   * printed as a badge on every page — a job title pinned to four surfaces in
   * mono uppercase is furniture, not information.
   */
  role: "Software developer",

  /** The homepage statement. One line per array entry. Set at ~120px. */
  headline: ["Hi, I’m Cerbis", "I make apps", "and games"],

  /** One paragraph under the headline. */
  intro:
    "I’m a developer from Florence. I build desktop apps in Rust and C#, websites, and interfaces for Roblox games. Most of my code is open, so you can check it yourself.",

  /**
   * The first thing on the homepage. `from` marks a starting price; without
   * it the price is exact. `hint` is the small text next to the name.
   */
  prices: [
    {
      title: "As a developer",
      items: [
        { name: "Script", hint: "Roblox or FiveM", from: true, price: "€49.99" },
        { name: "Discord bot", hint: "", from: true, price: "€99.99" },
        { name: "Website", hint: "one page", from: true, price: "€149.99" },
        { name: "Desktop app", hint: "", from: true, price: "€299.99" },
      ],
    },
    {
      title: "As a designer",
      items: [
        { name: "One screen", hint: "shop, inventory, settings", from: false, price: "€19.99" },
        { name: "10 screens or more", hint: "each", from: false, price: "€11.99" },
        { name: "Full in-game HUD", hint: "", from: false, price: "€24.99" },
        { name: "Import into Roblox Studio", hint: "per screen", from: false, price: "+€2.99" },
      ],
    },
  ],

  /**
   * Seasonal theme. "auto" turns Halloween on from 1 October to 2 November
   * in the visitor’s own timezone. "halloween" forces it on, "off" removes it.
   */
  season: "auto" as "auto" | "halloween" | "off",

  /** Live production URL. Used for canonical tags, sitemap and Open Graph. */
  url: "https://www.cerbis.xyz",

  email: "cerbi@cerbis.xyz",

  /** First year of public work. Printed on the About page and in JSON-LD. */
  since: "2022",

  /** Home base. Stated once, as a fact. */
  location: "Florence, Italy",

  /** Availability. Stated once, in the nav. Set `open: false` to flip it. */
  availability: {
    open: true,
    label: "Open to interesting work",
    closedLabel: "Not taking work",
  },

  /**
   * The metadata row under the homepage statement. These are claims about
   * you, so they live here rather than being invented in a component.
   */
  facts: [
    { label: "Based", value: "Florence, Italy" },
    { label: "Building since", value: "2022" },
    { label: "Currently", value: "Yappuccino" },
  ],

  /** Footer + contact links. `profile` marks URLs that identify me, for JSON-LD. */
  links: [
    { label: "GitHub", href: "https://github.com/cerbiss", profile: true },
    { label: "Hearthlens", href: "https://hearthlens.vercel.app/", profile: false },
    { label: "X", href: "https://x.com/CERBi_S", profile: true },
    { label: "Discord", href: "https://discord.com/users/1549424708292837438", profile: true },
  ],

  /** What I take on. Four reads best. */
  capabilities: [
    {
      title: "Native apps",
      body: "Desktop programs for Windows, macOS and Linux, in Rust or C#. They start fast, use little memory and come with an installer and updates.",
    },
    {
      title: "Developer tools",
      body: "Browser extensions, bridges between programs and scripts that take a boring job off your hands. They run on your own computer whenever possible.",
    },
    {
      title: "Web interfaces",
      body: "Websites and web apps with Next.js and React. I design them and I build them, for phone and desktop.",
    },
    {
      title: "Game systems",
      body: "Lua for FiveM and Roblox: anti-cheat, shops, economy and menus. The server checks everything, so players can’t fake it.",
    },
  ],

  /** Working principles. Each one points at a project that proves it. */
  principles: [
    {
      title: "I measure it",
      body: "Every number on this site comes from a real test. Yappuccino’s memory was measured in four situations on the same PC, and the steps are public.",
    },
    {
      title: "Your data stays with you",
      body: "HearthLens keeps your match history on your computer. The prompt enhancer works inside the browser. The Unreal bridge never leaves your PC.",
    },
    {
      title: "I keep it light",
      body: "If a program doesn’t need a browser, a cloud or a database, I leave it out. That is how a Discord client ends up at 30 MB.",
    },
    {
      title: "I say what’s missing",
      body: "What doesn’t work yet is written next to what does, so there are no surprises later.",
    },
  ],
} as const;

/** One developer role or project. Shown on the about page, newest first. */
export type DeveloperEntry = {
  /** "2024", or a range like "2023 — 2025". */
  period: string;
  /** What you were, e.g. "Gameplay scripter". */
  title: string;
  /** Studio, game or client. Leave out for solo work. */
  where?: string;
  detail: string;
  /** Rendered as a mono line under the detail. */
  stack?: readonly string[];
};

/* ---------------------------------------------------------------------------
   ABOUT PAGE COPY
   --------------------------------------------------------------------------- */
export const about = {
  /** Each string is one paragraph. */
  bio: [
    "I’m Cerbis, a developer from Florence. I make desktop apps, websites and Roblox game interfaces.",
    "I like rebuilding things that feel slow or heavy. That is how I made a Discord client that uses 30 MB, a Hearthstone companion that never touches the game, and an anti-cheat you can update while the server is running.",
    "I started in 2022 with Roblox interfaces and still design them. I work on my own projects and take on new ones when the idea is clear.",
  ],

  /** Grouped tool chips. */
  toolkit: [
    { group: "Languages", items: ["Rust", "C#", "TypeScript", "Python", "Lua"] },
    { group: "Desktop", items: ["Slint", "Skia", "Avalonia", ".NET"] },
    { group: "Web", items: ["Next.js", "React", "Tailwind CSS", "SQLite"] },
    { group: "Workflow", items: ["Git", "Linux", "Windows", "Vercel"] },
    { group: "Design", items: ["Figma", "Photoshop", "Illustrator"] },
  ],

  /**
   * Developer experience. Newest first. These are claims about you, so the
   * list starts empty — an empty array renders nothing on the about page.
   */
  developer: [
    {
      period: "2026 — now",
      title: "Yappuccino",
      where: "Native Discord client · open source",
      detail:
        "A Discord client written in Rust with Slint and Skia, with no browser engine anywhere. About 30 MB idle against 724 MB for the Electron app, with voice, video, screen sharing and ten themes. It continues the yapfast fork and is published as a beta.",
      stack: ["Rust", "Slint", "Skia", "Discord API"],
    },
    {
      period: "2026 — now",
      title: "HearthLens",
      where: "Hearthstone companion · .NET",
      detail:
        "A cross-platform overlay, deck tracker and Battlegrounds advisor. It reads Hearthstone’s logs and a few read-only memory values; it never writes to the game. One .NET core, Avalonia UI, SQLite history and installers for Windows, macOS and Linux.",
      stack: ["C#", ".NET 10", "Avalonia", "SQLite", "xUnit"],
    },
    {
      period: "2025 — now",
      title: "AqquaAC / FivemAC",
      where: "FiveM anti-cheat · open source",
      detail:
        "Server-side Lua anti-cheat with runtime-reloadable modules, ACE permissions and a documented threat model. Maintainer of AqquaAC and author of FivemAC, its score-decay and webhook-alert counterpart.",
      stack: ["Lua", "FiveM", "ConVars", "ACE"],
    },
    {
      period: "2025",
      title: "MC&D Onboarding Handbook",
      where: "Web app · live",
      detail:
        "A Next.js handbook for a roleplay company: eight searchable sections, four format generators, a command palette and a static deployment. Built with the company’s own archival visual language instead of a generic docs theme.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI"],
    },
  ] as readonly DeveloperEntry[],

  /** Short timeline. Newest first. */
  timeline: [
    {
      year: "2026",
      title: "Native apps",
      detail:
        "Yappuccino and HearthLens. Replacing browser-based tools with apps that draw their own windows and keep their data on the machine.",
    },
    {
      year: "2025",
      title: "Tools and systems",
      detail:
        "AqquaAC, the MC&D handbook and the prompt enhancer. Mostly open source, mostly server-side or in the browser, all documented.",
    },
    {
      year: "2024",
      title: "Open source",
      detail:
        "First public contributions, including Italian localisation work for YimMenu.",
    },
    {
      year: "2022",
      title: "Studio",
      detail:
        "Started building Roblox interfaces and Luau systems. The design archive still lives on this site, kept separate from the engineering work.",
    },
  ],
} as const;

/* ---------------------------------------------------------------------------
   SEO defaults
   --------------------------------------------------------------------------- */
export const seo = {
  titleTemplate: `%s — ${site.name}`,
  defaultTitle: `${site.name} — ${site.role}`,
  description: site.intro,
  keywords: [
    "Cerbis",
    "software developer Florence",
    "Rust developer",
    "native desktop app developer",
    "C# developer",
    "TypeScript developer",
    "Next.js developer",
    "open source developer",
    "developer tools",
    "interface design",
  ],
} as const;
