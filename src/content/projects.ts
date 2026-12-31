import type { Project } from "./types";

/* Roblox interfaces, newest first. Everything in this file is
   describable from the screens themselves — accurately titled and specified. */

export const projects: Project[] = [
  {
    slug: "hitmarker",
    title: "HITMARKER",
    summary:
      "The whole interface of my Roblox shooter: lobby, menus, battle pass, ranked and the HUD you fight with.",
    category: "HUD and menus",
    year: "2026",
    role: "Concept, UI design, Luau",
    tools: ["Roblox Studio", "Luau", "Blender"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/hitmarker/cover.webp",
      width: 1920,
      height: 1080,
      kind: "image",
      alt: "First person view of a colourful low-poly town with a glowing rifle, the callout Kill, five in a row, health on the left and bullets on the right",
    },
    overview:
      "HITMARKER is a fast first person shooter I am making on Roblox. It started under the name Super Realistic FPS. Everything on the screen is cut from the same broken glass: purple panels, sharp corners and one bright colour for the thing to press.",
    problem:
      "A shooter shows a lot at once, and many players are on it for the first time. They have to find a match, understand why they won or lost, and still see the enemy.",
    process: [
      {
        title: "One gold button",
        body: "Gold is kept for the main thing to do: Play in the lobby, Open on a crate, Stay after a match. Everything else is purple, pink or blue.",
      },
      {
        title: "The middle stays clear",
        body: "Health sits at the bottom left, bullets at the bottom right, weapons on the edge. Only hits, kills and Reload come near the crosshair, and they leave quickly.",
      },
      {
        title: "Say what happened",
        body: "The death screen names who got you, with which gun, from how far and how much health they had left. The end of a match shows what you earned.",
      },
      {
        title: "Plain words",
        body: "Turn speed instead of sensitivity, How much you see instead of field of view. The keys stay on the screen until you have used them.",
      },
      {
        title: "Sharp on a big screen",
        body: "The pictures were exported again in full colour and the big letters are drawn at the size they appear, so glows stay smooth at 2560 x 1440.",
      },
    ],
    solution:
      "Seven menu pages, a HUD, a buy panel, a scoreboard, death and result screens, and a tutorial, all in one style and all running in the game.",
    gallery: [
      { src: "/media/projects/hitmarker/showcase.mp4", kind: "video", ratio: "16/9", poster: "/media/projects/hitmarker/shop.webp", alt: "Video of the HITMARKER interface: every menu page, a crate opening, a fight, the 5v5 buy panel and the result screen", caption: "From the lobby to the end of a match, recorded in the game, no sound" },
      { src: "/media/projects/hitmarker/lobby.webp", width: 1920, height: 1080, kind: "image", alt: "Lobby in a low-poly town with a large gold Play button, the menu on the left and the wallet and battle pass on the right", caption: "Lobby" },
      { src: "/media/projects/hitmarker/play.webp", width: 1920, height: 1080, kind: "image", alt: "Play page with ten cards for teams, duels, battles, special modes and practice", caption: "Play" },
      { src: "/media/projects/hitmarker/hud.webp", width: 1920, height: 1080, kind: "image", alt: "HUD during a fight with a Kill callout, the score at the top, the list of kills, health, bullets and a Reload hint", caption: "HUD in a fight" },
      { src: "/media/projects/hitmarker/buy.webp", width: 1920, height: 1080, kind: "image", alt: "5v5 buy panel with pistols, quick guns, rifles, snipers, shields, team mates and a gold Ready button", caption: "5v5 buy panel" },
      { src: "/media/projects/hitmarker/weapons.webp", width: 1920, height: 1080, kind: "image", alt: "Weapons page with the Emberforge skin, its other skins and damage for head, body and legs", caption: "Weapons" },
      { src: "/media/projects/hitmarker/shop.webp", width: 1920, height: 1080, kind: "image", alt: "Shop page showing the legendary skin Wraithlight and ten more skins below it", caption: "Shop" },
      { src: "/media/projects/hitmarker/pass.webp", width: 1920, height: 1080, kind: "image", alt: "Battle pass page for season one, Broken Sky, with a free row, a pass row and three daily jobs", caption: "Battle pass" },
      { src: "/media/projects/hitmarker/ranked.webp", width: 1920, height: 1080, kind: "image", alt: "Ranked page with the player's rank Hollow I and a path of eight ranks up to Supernova", caption: "Ranked" },
      { src: "/media/projects/hitmarker/crate.webp", width: 1920, height: 1080, kind: "image", alt: "An opened Spark crate with the skin AKM Ironthorn and the chance of every reward on the left", caption: "Crates, with every chance written down" },
      { src: "/media/projects/hitmarker/settings.webp", width: 1920, height: 1080, kind: "image", alt: "Settings page for the crosshair with seven sliders and a live preview", caption: "Settings, with a live preview" },
      { src: "/media/projects/hitmarker/scoreboard.webp", width: 1920, height: 1080, kind: "image", alt: "Scoreboard with the headline You lead by 4 and nine players", caption: "Scoreboard" },
      { src: "/media/projects/hitmarker/death.webp", width: 1920, height: 1080, kind: "image", alt: "Death screen reading Shattered, with the name of the opponent, the weapon and a countdown", caption: "Death screen" },
      { src: "/media/projects/hitmarker/result.webp", width: 1920, height: 1080, kind: "image", alt: "Result screen reading You won, with the final table and the Shards earned", caption: "End of a match" },
    ],
    outcome:
      "It is live on Roblox in early access. The video and the screens were recorded in Roblox Studio, against bots and with every skin unlocked.",
    metrics: [
      { value: "7", label: "Menu pages" },
      { value: "10", label: "Choices on the Play page" },
      { value: "8", label: "Ranks, from Hollow to Supernova" },
    ],
  },

  {
    slug: "long-noon",
    title: "Long Noon",
    summary:
      "A 3D main menu where your avatar stands on a giant sundial and its shadow picks the button.",
    category: "3D menu",
    year: "2026",
    role: "Concept, UI design, Luau",
    tools: ["Roblox Studio", "Luau", "Blender"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/long-noon/cover.webp",
      width: 1920,
      height: 1080,
      kind: "image",
      alt: "Sunset main menu: a Roblox avatar on a stone sundial in the sea, its shadow falling on the word Play",
    },
    overview:
      "Move left or right and the sun moves with you. The avatar's shadow swings across the dial, lights up the word it touches, and the whole scene changes time of day.",
    problem:
      "Most Roblox menus are flat buttons over a blurred map. I wanted a menu people would want to play with before pressing Play.",
    process: [
      {
        title: "The shadow is the cursor",
        body: "There is no highlight box. The real shadow of your own avatar falls on Shop, Items, Play, Friends or Settings.",
      },
      {
        title: "Every word has its hour",
        body: "Turning the sun takes the scene from morning to midday, sunset, dusk and night, with new colours for the sky, sea and stone.",
      },
      {
        title: "The same dial for every page",
        body: "Opening Items, Friends or Settings swaps the words on the stone, with Back always in the middle.",
      },
    ],
    solution:
      "A complete menu built from low-poly parts, a cartoon sea and the player's own avatar. It works for any game: the title and the words are settings.",
    gallery: [
      { src: "/media/projects/long-noon/showcase.mp4", kind: "video", ratio: "16/9", poster: "/media/projects/long-noon/cover.webp", alt: "Video of the sundial menu being used, with the shadow moving between the words", caption: "The menu running in Roblox, 65 seconds, no sound" },
      { src: "/media/projects/long-noon/day.webp", width: 1920, height: 1080, kind: "image", alt: "Daytime menu with turquoise water and the shadow pointing at Items", caption: "Midday, shadow on Items" },
      { src: "/media/projects/long-noon/morning.webp", width: 1920, height: 1080, kind: "image", alt: "Pale morning menu with the shadow pointing at Shop", caption: "Morning, shadow on Shop" },
      { src: "/media/projects/long-noon/dusk.webp", width: 1920, height: 1080, kind: "image", alt: "Purple dusk menu with the shadow pointing at Friends", caption: "Dusk, shadow on Friends" },
      { src: "/media/projects/long-noon/night.webp", width: 1920, height: 1080, kind: "image", alt: "Night menu with a moon, stars and the shadow pointing at Settings", caption: "Night, shadow on Settings" },
    ],
    outcome: "It runs in Roblox Studio at 60 FPS on my PC.",
    metrics: [
      { value: "5", label: "Main menu choices" },
      { value: "5", label: "Times of day shown here" },
      { value: "60", label: "FPS on my PC" },
    ],
  },

  {
    slug: "crownfall",
    title: "Crownfall",
    summary:
      "The full pixel art interface for a medieval duelling game: the HUD and sixteen screens.",
    category: "HUD and menus",
    year: "2026",
    role: "UI design, pixel art, Luau",
    tools: ["Roblox Studio", "Luau", "Blender"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/crownfall/cover.webp",
      width: 1920,
      height: 1080,
      kind: "image",
      alt: "Pixel art HUD over a castle at night, with gold-framed buttons, a stat banner and the Bronze rank in the middle",
    },
    overview:
      "One interface for the whole game: shop, inventory, armory, forge, quests, daily rewards, journal, training, ranked and settings, all drawn in the same style.",
    problem:
      "A duelling game has a lot to show: gear, upgrades, ranks and rewards. The player still has to find the next fight quickly.",
    process: [
      {
        title: "Ranked stands out",
        body: "It gets the biggest button on the screen, with a sword through a crown. Everything else is smaller and grouped on the left.",
      },
      {
        title: "All the gear in one window",
        body: "Swords, axes, shields and armor share the Armory. Pick an item and you see your stats now and after you buy it.",
      },
      {
        title: "Eight ranks you can recognise",
        body: "Bronze to Legendary each have their own crest, used in the HUD, the journal and the ranked screen.",
      },
      {
        title: "Where the pieces come from",
        body: "Frames and lettering start from free CC0 packs by Gabriel Lima, recoloured and cut to size. Weapons, armour, crests, windows and buttons were made for this interface.",
      },
    ],
    solution:
      "A working Roblox interface that takes numbers in and sends button presses out, so it can be connected to a game without rewriting the screens.",
    gallery: [
      { src: "/media/projects/crownfall/hud.mp4", kind: "video", ratio: "16/9", poster: "/media/projects/crownfall/cover.webp", alt: "Video of the Crownfall interface, opening each window from the HUD", caption: "Every window in motion, 48 seconds, no sound" },
      { src: "/media/projects/crownfall/swords.webp", width: 1920, height: 1080, kind: "image", alt: "Armory window with a list of swords, a large preview and a stat comparison", caption: "Armory" },
      { src: "/media/projects/crownfall/forge.webp", width: 1920, height: 1080, kind: "image", alt: "Forge window showing the sword now and after the next level", caption: "Forge" },
      { src: "/media/projects/crownfall/shop.webp", width: 1920, height: 1080, kind: "image", alt: "Royal Shop window with passes, mythic gear and potions", caption: "Royal Shop" },
      { src: "/media/projects/crownfall/inventory.webp", width: 1920, height: 1080, kind: "image", alt: "Inventory window with filters, item grid and details", caption: "Inventory" },
      { src: "/media/projects/crownfall/daily.webp", width: 1920, height: 1080, kind: "image", alt: "Daily rewards window with seven days", caption: "Daily rewards" },
      { src: "/media/projects/crownfall/quests.webp", width: 1920, height: 1080, kind: "image", alt: "Quests window with four progress bars and rewards", caption: "Quests" },
      { src: "/media/projects/crownfall/ranked.webp", width: 1920, height: 1080, kind: "image", alt: "Ranked window with the eight ranks from Bronze to Legendary", caption: "Ranked" },
      { src: "/media/projects/crownfall/queue.webp", width: 1920, height: 1080, kind: "image", alt: "Ranked duel queue screen with a lion crest", caption: "Finding a duel" },
      { src: "/media/projects/crownfall/guide.webp", width: 1920, height: 1080, kind: "image", alt: "Journal opened like a book on the How to play page", caption: "Journal" },
      { src: "/media/projects/crownfall/practice.webp", width: 1920, height: 1080, kind: "image", alt: "Practice window with two towers to choose from", caption: "Practice" },
      { src: "/media/projects/crownfall/train.webp", width: 1920, height: 1080, kind: "image", alt: "Training window with targets unlocked by rank", caption: "Training" },
      { src: "/media/projects/crownfall/settings.webp", width: 1920, height: 1080, kind: "image", alt: "Settings window with music, sensitivity and speed", caption: "Settings" },
    ],
    outcome: "The interface opens and works in Roblox Studio, with example numbers.",
    metrics: [
      { value: "16", label: "Screens" },
      { value: "8", label: "Ranks" },
      { value: "4", label: "Gear types in the Armory" },
    ],
  },

  {
    slug: "art-deco-main-menu",
    title: "Last Floor",
    summary:
      "An art deco main menu that is a lift. The dial over the doors is the menu, and Play opens them.",
    category: "Menu",
    year: "2026",
    role: "UI design, 3D, prototype",
    tools: ["Blender", "HTML", "JavaScript"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/last-floor/cover.webp",
      width: 1920,
      height: 1080,
      kind: "image",
      alt: "Art deco lift lobby in brass and green marble. The dial over the doors points at Play, with Rewards, Shop, Inventory and Servers around it, and a Roblox avatar in a black hat stands in front",
    },
    overview:
      "A title screen in the style of the nineteen twenties. There is no list of buttons: there is a lift, and the needle on its dial points at Play, Shop, Inventory, Servers or Rewards. Last Floor is a name I made up for this screen.",
    problem:
      "A menu with equal buttons does not tell you which one starts the game. Play has to be the first thing you see, without hiding the rest.",
    process: [
      {
        title: "Play at the top",
        body: "The needle starts on Play, in the middle of the dial. One key starts the game.",
      },
      {
        title: "A needle with weight",
        body: "It swings past the word and settles, like a real lift dial. You can tell where you are without reading.",
      },
      {
        title: "The bottom line says what happens",
        body: "Enter to play, Enter to open the shop. It changes with the needle, so nobody has to press a key to find out.",
      },
      {
        title: "Built as a room",
        body: "Brass, marble and glass are 3D, so the lamps light the walls and my avatar. When the doors open, the light comes from inside the lift.",
      },
    ],
    solution:
      "One scene that holds the title, five choices and the way into the game. Settings sits in the corner, away from the dial.",
    gallery: [
      { src: "/media/projects/last-floor/showcase.mp4", kind: "video", ratio: "16/9", poster: "/media/projects/last-floor/cover.webp", alt: "Video of the menu: the lamps turn on, the needle moves across the dial, then the doors open", caption: "The lamps turn on, the needle moves, the doors open. No sound" },
      { src: "/media/projects/last-floor/shop.webp", width: 1920, height: 1080, kind: "image", alt: "The needle points at Shop and the bottom line reads Enter to open the shop", caption: "Choosing the shop" },
      { src: "/media/projects/last-floor/open.webp", width: 1920, height: 1080, kind: "image", alt: "The lift doors are open and warm light comes out behind the avatar", caption: "After pressing Play" },
    ],
    outcome:
      "It is a working prototype that runs in the browser, and the video is recorded from it. It is not in a game yet.",
    metrics: [
      { value: "5", label: "Places on the dial" },
      { value: "1", label: "Key to start the game" },
      { value: "36", label: "Frames for the doors" },
    ],
  },

  {
    slug: "tactical-loadout-stash",
    title: "Loadout & Stash",
    summary:
      "What you wear, carry and own on one screen. The interface is black and white, so your gear is the only colour.",
    category: "Menu",
    year: "2026",
    role: "UI design, 3D, prototype",
    tools: ["Blender", "HTML", "JavaScript"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/stash/cover.webp",
      width: 1920,
      height: 1080,
      kind: "image",
      alt: "Inventory screen in a dark bunker: a Roblox avatar with eight gear slots on the left, a rig, pockets and a backpack in the middle, and a stash full of weapons, food and tools on the right",
    },
    overview:
      "The inventory of a game where you go in, take what you can and try to leave. What you are wearing, what you are carrying and what you own sit side by side, with no pages in between.",
    problem:
      "These inventories are full of small things. If the interface is loud too, you lose time looking for a bandage while someone is looking for you.",
    process: [
      {
        title: "Your gear brings the colour",
        body: "Panels, text and buttons are only black and white. The red bottle and the green first aid kit are easy to find because nothing competes with them.",
      },
      {
        title: "Cells answer before you let go",
        body: "Drag something and the cells under it turn white if it fits, or striped if the space is taken. Long things turn with R while you hold them.",
      },
      {
        title: "A closed slot says why",
        body: "The goggles slot is striped and reads Blocked by the mask, so you never wonder why nothing goes in.",
      },
      {
        title: "A real place behind it",
        body: "Every object is a 3D model under the same light. Behind them there is a small bunker with one lamp and my avatar.",
      },
    ],
    solution:
      "One screen with eight body slots, four kinds of bags and pockets, a stash with filters, a weight counter and a close look at your weapon.",
    gallery: [
      { src: "/media/projects/stash/showcase.mp4", kind: "video", ratio: "16/9", poster: "/media/projects/stash/cover.webp", alt: "Video of the inventory: a fuel can and a crowbar are moved to the backpack, the stash is filtered, and the carbine turns around", caption: "Moving, turning and filtering things, then a look at the carbine. No sound" },
      { src: "/media/projects/stash/fits.webp", width: 1920, height: 1080, kind: "image", alt: "A fuel can is dragged over the backpack and the cells under it are white", caption: "White cells: it fits" },
      { src: "/media/projects/stash/blocked.webp", width: 1920, height: 1080, kind: "image", alt: "The fuel can is over the binoculars and the cells under it are striped", caption: "Stripes: the space is taken" },
      { src: "/media/projects/stash/filter.webp", width: 1920, height: 1080, kind: "image", alt: "Only medical things are bright in the stash, the rest is dark", caption: "Showing only medical things" },
      { src: "/media/projects/stash/inspect.webp", width: 1920, height: 1080, kind: "image", alt: "Close view of the carbine with its parts, damage, rounds a minute, recoil and range", caption: "A close look at the carbine" },
    ],
    outcome:
      "It is a working prototype that runs in the browser: in the video the mouse is really moving things. It is not in a game yet.",
    metrics: [
      { value: "8", label: "Body slots" },
      { value: "154", label: "Cells in the stash" },
      { value: "44", label: "Different objects" },
    ],
    credits: {
      text: "The weapons are 3D models from Sketchfab, under CC BY 4.0. I changed their shape and paint. Most other objects are from Poly Haven, under CC0.",
      links: [
        { label: "SLR AR-15 by AlexFinsher", href: "https://sketchfab.com/3d-models/slr-ar-15-429b6ef8516b46dca8992e78c4bf7a55" },
        { label: "AK-47 by skartemka", href: "https://sketchfab.com/3d-models/ak-47disassembly-of-weapons-a1a1750320864923884608db5dc0ea33" },
        { label: "Remington 870 by 8sianDude", href: "https://sketchfab.com/3d-models/remington-870-police-magnum-12-gauge-shotgun-eea11de7e9d24b6683962b8388c319eb" },
        { label: "SIG Sauer Handgun by Michael Egorov", href: "https://sketchfab.com/3d-models/sig-sauer-handgun-60a8cea2656640f3b4e0968650a2167b" },
        { label: "CC BY 4.0 licence", href: "https://creativecommons.org/licenses/by/4.0/" },
        { label: "Poly Haven", href: "https://polyhaven.com" },
      ],
    },
  },

  {
    slug: "navigation-hub",
    title: "Index",
    summary:
      "The main navigation modal and router for game modes, shops, and inventories.",
    category: "Menu",
    year: "2025",
    role: "UI design, art direction",
    tools: ["Figma", "Photoshop", "Roblox Studio"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/Index.png",
      width: 936,
      height: 700,
      kind: "image",
      alt: "Index navigation modal with portal buttons to game modes, shops and inventory",
      ratio: "4/3",
    },
    overview:
      "The central hub modal that opens on join and routes players to modes, shops, and inventory. Built to establish the core visual theme and button layout for all other screens.",
    problem:
      "The brief called for eight destinations on one modal. A generic grid of identical buttons provides no visual hierarchy to guide new players.",
    process: [
      {
        title: "Set the design language first",
        body: "Thick cartoon borders, bevelled frames, and bright gradient backdrops established the foundational style for the entire game.",
      },
      {
        title: "Sized the buttons by frequency",
        body: "Primary game modes received large hero portals, while secondary utility menus use compact buttons for clear visual flow.",
      },
      {
        title: "Modular header component",
        body: "Standardized title ribbon and close button that can be reused across all game modals with contextual icons.",
      },
    ],
    solution:
      "One structured modal, clear hierarchy of destinations, and responsive scaling from mobile touch screens to desktop monitors.",
    gallery: [],
    outcome:
      "Established the design tokens and layout rules for the remaining eight screens in the game.",
    metrics: [],
  },

  {
    slug: "vendor-gateway",
    title: "Vendor",
    summary:
      "The merchant screen that routes spending into random rolls or flat stat upgrades.",
    category: "Menu",
    year: "2025",
    role: "UI design",
    tools: ["Figma", "Roblox Studio"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/Vendor.png",
      width: 936,
      height: 530,
      kind: "image",
      alt: "Vendor hub with two large cards routing to gacha rolls and stat upgrades",
      ratio: "16/9",
    },
    overview:
      "A clean merchant portal that cleanly splits progression into two distinct loops: Gacha Rolls and Upgrades.",
    problem:
      "Combining both systems into a complex tabbed modal causes confusion and buries the secondary upgrade economy.",
    process: [
      {
        title: "Two clear visual cards",
        body: "Distinct blue for Gacha and green for Upgrades with bold graphics so players understand their choices immediately.",
      },
      {
        title: "Full-card hit targets",
        body: "The entire card acts as a touch target, eliminating accidental mis-taps on mobile devices.",
      },
      {
        title: "Consistent vendor framing",
        body: "Shopping bag ribbon header that aligns with the overall studio aesthetic.",
      },
    ],
    solution:
      "A frictionless two-choice decision screen. Tap, choose, and enter the respective menu immediately.",
    gallery: [],
    outcome:
      "Streamlined the entry flow into the core economy loops without unnecessary sub-menus.",
    metrics: [],
  },

  {
    slug: "gacha-rng-system",
    title: "Gacha",
    summary:
      "RNG roll screen with live drop-rate probabilities, dual currencies, and 1x / 3x / 10x pulls.",
    category: "Economy",
    year: "2025",
    role: "UI design, economy UX",
    tools: ["Figma", "Roblox Studio"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/Gacha.png",
      width: 936,
      height: 756,
      kind: "image",
      alt: "Gacha roll screen with a rarity odds table beside the roll buttons",
      ratio: "4/3",
    },
    overview:
      "The main roll interface with fully transparent odds display directly visible next to pull buttons.",
    problem:
      "Burying drop probabilities behind hidden buttons hurts player trust and friction.",
    process: [
      {
        title: "Integrated odds table",
        body: "Seven color-coded rarity tiers permanently listed beside the roll buttons.",
      },
      {
        title: "Tiered pull increments",
        body: "1x for early gameplay, 3x for mid-tier players, and 10x for bulk late-game rolls.",
      },
      {
        title: "Separated currency rows",
        body: "Standard rolls and premium rolls isolated into dedicated visual rows to avoid accidental currency spend.",
      },
    ],
    solution:
      "Two-tier roll board with visible odds table, dice theme ribbon, and high-contrast roll triggers.",
    gallery: [],
    outcome: "A roll screen that shows its odds and offers multi-pulls in fixed steps.",
    metrics: [
      { value: "7", label: "Rarity tiers" },
      { value: "1x / 3x / 10x", label: "Pull sizes" },
      { value: "2", label: "Currencies" },
    ],
  },

  {
    slug: "gems-currency-shop",
    title: "Gems Shop",
    summary:
      "Premium currency packs laid out with clear value scaling and honest pricing.",
    category: "Shop",
    year: "2025",
    role: "UI design",
    tools: ["Figma", "Photoshop"],
    published: true,
    featured: false,
    cover: {
      src: "/media/projects/GemsShop.png",
      width: 922,
      height: 762,
      kind: "image",
      alt: "Gems shop with tiered currency packs and price pills",
      ratio: "4/3",
    },
    overview:
      "Gem packs showing Robux costs and currency yields side-by-side without deceptive countdowns.",
    problem:
      "Currency stores often clutter the screen with artificial timers and misleading discount badges.",
    process: [
      {
        title: "Clear icon progression",
        body: "Distinct visual progression from single gems to treasure chests so bundle size reads from the icon alone.",
      },
      {
        title: "Balanced typographic weight",
        body: "Both gem quantities and Robux prices are legible with equal visual emphasis.",
      },
      {
        title: "Standardized buy actions",
        body: "The buy button sits in the same place on every bundle card, so prices compare down one line.",
      },
    ],
    solution:
      "A structured grid layout with clear price tags and clean purchase prompt handoffs.",
    gallery: [],
    outcome:
      "Clean monetization storefront with frictionless purchase interaction.",
    metrics: [],
  },

  {
    slug: "gamepass-vip-store",
    title: "Season Pass",
    summary:
      "Tiered progression track with Free & Premium reward lanes, tier skips, and batch claiming.",
    category: "Shop",
    year: "2025",
    role: "UI design",
    tools: ["Figma", "Photoshop"],
    published: true,
    featured: false,
    cover: {
      src: "/media/projects/Pass.png",
      width: 1002,
      height: 762,
      kind: "image",
      alt: "Season pass menu with Free and Premium tier progression and claim buttons",
      ratio: "4/3",
    },
    overview:
      "A complete battle pass interface with Free and Premium reward tracks, XP progression bar, Skip tier button, and a 1-click Claim All feature.",
    problem:
      "Many battle pass screens crowd information or make it difficult for mobile players to see their next reward tier.",
    process: [
      {
        title: "Dual track layout",
        body: "Clear horizontal layout showing Free rewards on top and Premium pass rewards below with lock indicators.",
      },
      {
        title: "Progress and level bar",
        body: "High-contrast XP level bar (67/100) showing exact player progression at a glance.",
      },
      {
        title: "Batch actions",
        body: "Added dedicated Skip and Claim All buttons so players don’t have to claim 50 rewards individually.",
      },
    ],
    solution:
      "A bold, responsive Season Pass menu built with clear unlock milestones and gold ribbon header.",
    gallery: [],
    outcome:
      "One screen for both reward tracks, with tier skips and a single Claim All.",
    metrics: [],
  },

  {
    slug: "stat-upgrades",
    title: "Upgrades",
    summary:
      "Stat upgrade board with level caps, drawn icon badges, and Buy 1 / Buy Max controls.",
    category: "Economy",
    year: "2025",
    role: "UI design, icon work",
    tools: ["Figma", "Photoshop"],
    published: true,
    featured: false,
    cover: {
      src: "/media/projects/Upgrades@2x.png",
      width: 1872,
      height: 1685,
      kind: "image",
      alt: "Upgrade menu rows showing level caps with Buy 1 and Buy Max buttons",
      ratio: "1/1",
    },
    overview:
      "Stat progression board covering storage capacity, luck multipliers, and speed upgrades with explicit level ceilings.",
    problem:
      "Repeated single-tap upgrading becomes tedious when players need to spend large currency reserves.",
    process: [
      {
        title: "Buy 1 and Buy Max buttons",
        body: "Both options available per row: Buy 1 for precision and Buy Max for instant bulk level-ups.",
      },
      {
        title: "Custom drawn vector icons",
        body: "Custom backpack, clover, and rocket icons give each upgrade path distinct visual identity.",
      },
      {
        title: "Visible level ceilings",
        body: "Every row displays current level and max cap (e.g., 1/24, 1/100) clearly.",
      },
    ],
    solution:
      "Green grid upgrade board with dual buy triggers per row and crisp level indicators.",
    gallery: [],
    outcome:
      "Massive quality-of-life upgrade eliminating repetitive tapping for high-level players.",
    metrics: [
      { value: "3", label: "Upgrade tracks" },
      { value: "Buy 1 / Max", label: "Actions per row" },
      { value: "24 / 100 / 10", label: "Level caps" },
    ],
  },

  {
    slug: "daily-rewards",
    title: "Daily Rewards",
    summary:
      "6-day login calendar with distinct state indicators and double-sized milestone rewards.",
    category: "Popup",
    year: "2025",
    role: "UI design",
    tools: ["Figma", "Roblox Studio"],
    published: true,
    featured: true,
    cover: {
      src: "/media/projects/DailyRewards.png",
      width: 1872,
      height: 1399,
      kind: "image",
      alt: "Six-day daily reward calendar with claim, locked and claimed states",
      ratio: "4/3",
    },
    overview:
      "A 6-slot daily reward popup with green Claim states, red Locked states, and grey Claimed states.",
    problem:
      "Generic login rewards fail to motivate players when the final jackpot reward isn’t visually exciting.",
    process: [
      {
        title: "Three clear visual states",
        body: "Unambiguous color coding for ready, locked, and completed days.",
      },
      {
        title: "Double-sized Day 6 card",
        body: "Day 6 milestone reward occupies a double card slot to emphasize the grand prize.",
      },
      {
        title: "Reusable modal frame",
        body: "Shares the standard title ribbon and close button system.",
      },
    ],
    solution:
      "A 6-slot calendar grid where the final reward is prominently featured from day one.",
    gallery: [],
    outcome: "Clean retention mechanic with clear visual incentives.",
    metrics: [
      { value: "6", label: "Day loop" },
      { value: "3", label: "Card states" },
      { value: "2x", label: "Day six slot" },
    ],
  },

  {
    slug: "settings-controls",
    title: "Settings",
    summary:
      "Lightweight overlay panel with toggle switches for audio and graphics performance.",
    category: "Menu",
    year: "2025",
    role: "UI design",
    tools: ["Figma", "Roblox Studio"],
    published: true,
    featured: false,
    cover: {
      src: "/media/projects/Settings.png",
      width: 480,
      height: 698,
      kind: "image",
      alt: "Settings panel with glowing toggle switches for shadows and audio",
      ratio: "2/3",
    },
    overview:
      "A compact settings panel for shadows and audio toggles that keeps live gameplay visible.",
    problem:
      "Full-screen settings menus obscure gameplay and make switch states difficult to verify at a glance.",
    process: [
      {
        title: "High-contrast switch glow",
        body: "Green glow for active state and red for disabled state, easily readable on mobile screens.",
      },
      {
        title: "Compact non-intrusive sheet",
        body: "Narrow overlay allows players to hear and see setting adjustments in real time.",
      },
    ],
    solution:
      "Streamlined two-switch settings overlay optimized for quick touch toggles.",
    gallery: [],
    outcome: "Fast, unobtrusive settings interface with clear toggle feedback.",
    metrics: [],
  },

  {
    slug: "quicknav-sidebar",
    title: "HUD Sidebar",
    summary:
      "Persistent left-docked quick-access HUD bar for shop, settings, codes, and inventory.",
    category: "HUD",
    year: "2025",
    role: "UI design, HUD",
    tools: ["Figma", "Roblox Studio"],
    published: true,
    featured: false,
    cover: {
      src: "/media/projects/LeftSideBar.png",
      width: 357,
      height: 571,
      kind: "image",
      alt: "Vertical HUD sidebar with icon buttons for shop, settings, codes and inventory",
      ratio: "2/3",
    },
    overview:
      "A vertical HUD strip docked to the left edge providing instant access to primary menus during gameplay.",
    problem:
      "On-screen HUD icons often collide with default mobile joystick controls and thumb zones.",
    process: [
      {
        title: "Thumb-friendly middle-left placement",
        body: "Positioned clear of the lower-left mobile movement stick.",
      },
      {
        title: "Color-coded icon pills",
        body: "Distinct background colors allow recognition before reading button labels.",
      },
      {
        title: "Active state border",
        body: "Active open menu highlights with a glowing border.",
      },
    ],
    solution:
      "A compact 4-button sidebar cleanly integrated into the active game loop.",
    gallery: [],
    outcome: "Ergonomic mobile HUD navigation that stays clear of active gameplay.",
    metrics: [],
  },
];

/* ---------------------------------------------------------------------------
   Selectors
   --------------------------------------------------------------------------- */
export const publishedProjects = projects.filter((p) => p.published);

export const featuredProjects = publishedProjects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}

/** Wraps around, so the last case study points back at the first. */
export function getNextProject(slug: string): Project | undefined {
  const i = publishedProjects.findIndex((p) => p.slug === slug);
  if (i === -1) return undefined;
  return publishedProjects[(i + 1) % publishedProjects.length];
}
