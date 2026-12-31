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
- Dark slate, charcoal, stone grey, earthy browns, and restrained cyan/teal light. Emerald, sapphire, and amethyst are accent colours, not dominant panels.
- Rugged, angular display lettering paired with clean, readable interface typography.
- The environment should feel mysterious and atmospheric, but never obscure essential information or navigation.
- Avoid generic corporate/gaming-template visuals, cyberpunk styling, horror, and childish cartoon styling.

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
- Logo blend treatment has been corrected so the supplied mark can retain its intended colours.

## Remaining launch work

1. Inspect the latest Vercel deployment on desktop and mobile; confirm every new asset loads.
2. Refine the cave illustration toward more natural, irregular rock formations and add additional mineral detail where useful.
3. Replace illustrative game art with approved in-game screenshots, title art, and trailers as they become available.
4. Add real studio contact details and official social links.
5. Build dedicated game detail pages as project information is ready.
6. Test keyboard navigation, focus visibility, contrast, reduced motion, loading performance, and all external links.
7. Connect the owned domain `dampcrampt.com` in Vercel when the production deployment is ready.

## Working rule for future contributors

Preserve the established cave identity, the official logo, and the exact parent/sub-game hierarchy. Do not flatten sub-games into separate portfolio projects. Make changes directly in this repository and keep the site functional, responsive, and accessible.
