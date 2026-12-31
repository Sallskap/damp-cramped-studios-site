# Damp Cramped Studios — Website

A responsive, immersive cave-themed website for the independent game studio **Damp Cramped Studios**. The website is intended to feel like entering and exploring a mysterious underground cave, while keeping studio information and game discovery clear and accessible.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vercel settings: Framework Preset **Vite**, Build Command **npm run build**, Output Directory **dist**. Vercel should deploy automatically when commits land on the connected production branch.

## Creative direction

- Surreal underground cave system with bioluminescence, natural stone, pools, mineral veins, and gemstone formations.
- **Natural rock must dominate the palette.** The site should read as a real, earthy cave first, with gemstones as occasional discoveries. It must not look cybernetic, neon-blue, or like a sci-fi control room.
- Rugged, angular display lettering paired with clean, readable interface typography.
- The environment should feel mysterious and atmospheric, but never obscure essential information or navigation.
- Avoid generic corporate/gaming-template visuals, cyberpunk styling, horror, and childish cartoon styling.

### Colour palette and proportions

Use these colours as the guiding palette. The proportions are approximate visual balance across the whole site, not rigid per-component values.

| Role | Colour | Hex | Approx. share |
|---|---|---:|---:|
| Deep cave shadow | Warm near-black | `#111412` | 30% |
| Main stone | Charcoal slate | `#292B28` | 20% |
| Rock surfaces | Weathered stone grey | `#55534B` | 16% |
| Mid-tone stone | Limestone / taupe grey | `#969187` | 10% |
| Earth | Soil and warm brown | `#76543D` | 10% |
| Light stone | Aged limestone lettering | `#E8E1D2` | 8% |
| Moss / emerald | Muted green mineral | `#668C69` | 2% |
| Amethyst | Muted purple mineral | `#9278A9` | 1.5% |
| Sapphire | Dusty blue mineral | `#607E9B` | 1% |
| Bioluminescence | Soft mineral aqua | `#83C8B8` | 1% |
| Ruby | Muted red mineral | `#9A6258` | 0.5% |

**Palette rules**
- Grey, charcoal, taupe, limestone, and brown are the primary visible colours. Large walls, backgrounds, cards, borders, and shadows should use these natural tones.
- Browns should be genuinely present in the cave: soil, damp earth, warm rock strata, timber, and mineral staining. Do not leave the whole environment as blue-grey.
- Gem colours should appear as small, distinct mineral deposits, crystal clusters, inlays, or restrained interface markers. Emerald, amethyst, sapphire, and ruby should each retain their own recognisable hue rather than being blended into a general cyan wash.
- Bioluminescent aqua is a lighting effect, not the site's base colour. Use it sparingly for a few glowing crystals, tiny spores, focus states, and selected highlights. Avoid broad cyan gradients, large blue glows, and glowing outlines around every panel.
- Keep shadows neutral or slightly warm. Avoid navy-blue overlays and excessive teal colour grading.
- Text should use aged limestone / warm off-white, with warm grey secondary copy. Maintain readable contrast.
- When adding new art, begin with a neutral grey/brown stone base and introduce gemstone colour only where a mineral or light source justifies it.
- If a section looks predominantly blue at first glance, it is off-palette and should be corrected.

## Environment and interaction

The chosen approach is a **2.5D hybrid cave**: layered illustrated environments with selective 3D elements only where they add value. The whole site should not depend on a heavyweight Three.js scene.

The entrance uses five depth concepts:
1. Abyss — distant darkness and silhouettes, slowest movement.
2. Distant formations — arches, stalactites, and far-off rock shapes.
3. Main environment — irregular cave walls, ledges, and mineral formations.
4. Foreground — crystal clusters, rocks, plants, and pools, moving faster.
5. Atmosphere — mist, drifting motes, glow, and light rays.

Use subtle scroll parallax and restrained pointer-driven camera movement. Future environmental interactions can include gemstone hover/click glow, passage navigation, water reflections/ripples, pulsing plants, and a floating compass/map. Keep conventional navigation and direct section links available at all times.

## Site map

1. **The Entrance** — home, studio identity, official logo, short introduction, featured game route, and the descent into the rest of the site.
2. **The Underground** — studio background, philosophy, independent operation, and transparent disclosure of AI-assisted tools.
3. **The Gem Galleries** — portfolio, game descriptions, screenshots, trailers, development status, and platform links.
4. **The Workshop** — development updates, experiments, behind-the-scenes notes, and process.
5. **The Passage** — contact and business inquiries, plus official social links.

## Portfolio hierarchy

Main games are top-level entries. A title in parentheses or a clearly marked subtitle is a sub-game inside its parent game, not a separate studio release.

- **Current:** EyeSpiraling
  - **RPD — Randall's Pinball Dungeon** (sub-game inside EyeSpiraling)
- **Coming soon:** Baba's SpelSkap
  - **All Bosses Must Die** (sub-game)
- **Coming soon:** Arms Race of Attrition
  - **For Sisyphus' Enjoyment** (sub-game)
- **Coming soon:** GubbbleBumPopStoppers
  - **Bob's Bowling Bonanza** (sub-game)
- **Coming soon:** Proper Chess
  - **Panicked Tides** (sub-game)

EyeSpiraling is described as an overstimulating I-Spy roguelite. Its official game link is https://www.eyespiraling.com/.

## Mascot and logo rules

- The supplied Damp Cramped Studios bear-in-a-cave logo is the official studio mark. Do not redesign or replace it with a generic bear.
- Use the supplied artwork at its natural colours and transparency; do not darken it with multiply blending.
- The bear is deadpan and expressionless. The glasses are perfectly circular nerd spectacles with small pieces of tape at the sides. No pupils or visible irises: lens reflections are sheen only, not glowing eyes.
- The mascot should appear sparingly as a recurring studio resident (for example, at a workstation, in the workshop, or on a loading state). Keep animation restrained.

## Studio disclosure copy

Damp Cramped Studios is independently operated. The site should be honest that AI-assisted technologies may be used as tools, without making AI the studio's identity. Suggested wording:

> Development combines traditional creative workflows with modern tools, including AI-assisted technologies where appropriate. These tools support experimentation, iteration, and production, while creative direction and project decisions remain studio-led.

## Technical direction

- Vite + HTML + CSS + JavaScript.
- GitHub repository: https://github.com/Sallskap/damp-cramped-studios-site
- Vercel deployment from the production branch.
- Lightweight SVG/illustrated cave layers, CSS parallax, accessible JavaScript interactions.
- Responsive desktop, tablet, and mobile layouts.
- Respect `prefers-reduced-motion`; maintain keyboard access, readable contrast, and a non-animated fallback.
- Optimise asset sizes and lazy-load non-critical media as the site grows.

## Current implementation

- Fixed header with Entrance, About, Games, Workshop, Contact, and an Explore cave directory.
- Five-section site structure and responsive navigation.
- Entrance parallax layers, pointer camera drift, bioluminescent motes, and reduced-motion handling.
- Studio philosophy cards and AI-assisted workflow disclosure.
- EyeSpiraling portfolio card with RPD nested within it.
- Four upcoming parent games with their sub-game titles.
- Workshop and Passage sections.
- Detailed cave-chamber SVG and a bespoke EyeSpiraling-themed feature illustration have been added.
- Added a reusable illustrated chamber architecture layer to The Underground, The Gem Galleries, The Workshop, and The Passage. Interior sections now have a vaulted rock roof, irregular side walls, strata, mineral seams, embedded crystals, a stone/earth floor, and dark tunnel depth rather than relying on a flat background.
- Added chamber-specific framing and warm stone/brown treatments so the interior sections read as connected physical spaces. The Entrance remains the broad arrival cavern; the later sections are distinct rooms within the same cave.
- Logo blend treatment has been corrected so the supplied mark can retain its intended colours.

## Remaining launch work

1. Inspect the latest Vercel deployment on desktop and mobile; confirm every new asset loads.
2. Refine and differentiate the chamber architecture for each section: add unique passage openings, rock ledges, pools, stalagmites, embedded mineral clusters, and more convincing connections between rooms. The current shared chamber illustration establishes the architecture system but still needs individual environmental art.
3. Replace illustrative game art with approved in-game screenshots, title art, and trailers as they become available.
4. Add real studio contact details and official social links.
5. Build dedicated game detail pages as project information is ready.
6. Test keyboard navigation, focus visibility, contrast, reduced motion, loading performance, and all external links.
7. Connect the owned domain `dampcrampt.com` in Vercel when the production deployment is ready.

## Working rule for future contributors

Preserve the established cave identity, the official logo, and the exact parent/sub-game hierarchy. Do not flatten sub-games into separate portfolio projects. Make changes directly in this repository and keep the site functional, responsive, and accessible.
