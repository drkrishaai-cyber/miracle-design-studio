# Miracle Design Studio: 3D Website Build Pack

Prepared 18 December 2026. Concept demo. Everything marked [PLACEHOLDER] must be confirmed with the studio before real use.

## Part 0. Read this first

**Why the first demo looked cartoonish, and the fix.** Realism does not come from primitive 3D shapes. It comes from photographic imagery. So the plan is:

1. Generate photorealistic room images with an AI image model.
2. Turn a few of them into short camera-move videos with Google's Omni model.
3. Play those frames in a scroll-driven canvas, so the visitor "walks through" a real-looking room.
4. Add a depth-parallax effect to stills for a 3D feel at almost no cost.
5. Use real 3D (Three.js) only where interaction needs it, and only as an optional upgrade.

**What is verified about the free tools (December 2026):**

- Google Omni (Gemini Omni 1.2 Flash) is available free inside Google Vids. Google's own announcement says a Google account can generate up to three 15-second videos per month at no cost. Generation in Vids is desktop only. The Gemini API lists no free tier for Omni, so do not plan on API use. Free promotions in the Gemini app have come and gone, so check what is on offer the day you start. Treat every clip as precious: storyboard first.
- Gemini image generation: the newest model reported in December 2026 is Nano Banana 3. Free-tier image limits have been cut repeatedly and Google publishes no fixed number, so generate in short bursts and keep a log of what you made.
- ChatGPT image generation is available to free users with a usage limit but no published fixed quota.
- Bing Image Creator offers about 15 fast creations a day on a free Microsoft account (as reported in December 2026). Use it as overflow for non-hero images.
- Antigravity free tier: unlimited tab completions and command requests, plus a weekly agent quota based on work done. Limits have been reduced before, so work in small, scoped tasks.
- Bolt free: about 300K tokens a day (1M a month) with Bolt branding on hosted sites. Lovable free: about 5 credits a day. v0 free: very small allowance and non-commercial publishing. Use these for prototypes only.

If any number above has changed, trust the tool's own pricing page over this document.

**Order of work**

1. Part 1: lock the brand (logo file is separate: `miracle-logo.svg`).
2. Part 2: make the images and the one or two video clips. Do this before coding.
3. Optimize the assets (commands in Part 2).
4. Part 3: paste the MASTER PROMPT into Antigravity (or Bolt) as the project brief and rules.
5. Part 4: run the phase prompts one at a time. Review and commit after each.
6. Part 5: run the checklist before showing anyone.

**Honesty rules (non-negotiable)**

- AI-generated rooms are **concept visuals**, not Miracle's finished projects. Label them "Concept render" until the studio's real photos replace them. Presenting generated images as completed client work can be misleading advertising and will damage trust the moment a founder notices.
- Use only the real facts listed in Part 3. Mark everything else as a placeholder.
- Do not generate fake testimonials, fake awards, or fake project counts.
- Do not generate photos of the founders. Use their real photos.

---

## Part 1. Brand kit (demo)

**Name:** Miracle Design Studio. Founders: Bhavisha Kamdar and Paresh Kamdar. Mumbai (Kandivali West listing; confirm address).

**Logo concept:** two linked arches form an "m", like doorways or the curved furniture in their photography, with a small four-point spark above the join for the "miracle". The arches say "home" and "detail"; the spark says "the miracle is in the detail". File: `miracle-logo.svg` (wordmark uses a serif; convert text to outlines in Figma or Inkscape before final use). For the favicon, use only the symbol: crop the viewBox to `0 0 120 120`. Check trademark availability before any real rollout.

**Hero heading (chosen):** "Form follows the way you live."

Sub-line: "Design-and-build interiors for Mumbai homes and workspaces, led by Bhavisha and Paresh Kamdar."

**Why it works:** it restates the studio's own philosophy (function regulates form) in plain, warm language, and it is short enough for a phone.

**Alternative headings to A/B test:**

- "Homes planned around how you live."
- "The miracle is in the detail."
- "Interiors that work as well as they look."
- "One team. One plan. Your home, finished on time." (use only if the on-time claim is verified)

**Taglines:** "The miracle is in the detail." / "Designed to be lived in." / "Mumbai interiors, built end to end."

**Voice:** calm, specific, warm, plain verbs, sentence case. No hype words ("world-class", "best"). Say what happens: "Message us on WhatsApp" not "Submit".

**CTA vocabulary (keep consistent everywhere):**

- Primary: "Message us on WhatsApp"
- Secondary: "Plan my flat"
- Tertiary: "Call the studio"
- Success text after the plan tool: "Plan ready. Send it to the studio on WhatsApp."

**Palette (taken from the brand's photography):**

- Linen `#EEE6D9` (page background)
- Sand `#D9C3A5` (surfaces)
- Cocoa `#2A2420` (text)
- Bronze `#8A6A3F` (accent, logo symbol)
- Sage `#8D9B86` (secondary accent)
- Dark mode: background `#1B1613`, text `#F1E8DA`, accent `#D3AE78`

**Type:** Fraunces (headings, soft and curvy like their furniture) with Instrument Sans (body). Both are open-licensed Google Fonts; self-host them as WOFF2. If Hindi or Marathi pages are added, pair with Noto Sans Devanagari.

---

## Part 2. Asset pipeline (free tools)

### 2.1 Shot list (keep it small, credits are scarce)

| ID | Shot | Format | Use |
|---|---|---|---|
| S1 | Living room wide, camera at start | 16:9 and 9:16 | Hero start frame |
| S2 | Same room, camera closer to sofa and table | 16:9 and 9:16 | Hero end frame |
| S3 | Bedroom with cove lighting | 16:9 | Project card, parallax |
| S4 | Dining or kitchen | 16:9 | Project card, parallax |
| S5 | Close-up of joinery or fluted panel with light | 4:5 | Micro-detailing proof |
| S6 to S9 | S1 sofa in four fabric/wall pairings (camel, ivory, sage, cocoa) | 16:9 | Finish switcher |
| V1 | One 8 to 10 second camera move from S1 to S2 | 16:9 | Hero scroll sequence |

Total: about 9 stills and 1 video. That fits one Omni free month and a few days of free image allowance.

### 2.2 Image prompt template (paste into Gemini or ChatGPT Images)

Replace the bracketed parts. Keep the same style block in every prompt for consistency.

STYLE BLOCK:
"Photorealistic architectural interior photograph, luxury contemporary Mumbai apartment, soft warm palette of linen, sand and cocoa with bronze accents, polished large-format marble floor, fluted timber wall panelling, floor-to-ceiling sheer curtains in natural linen, concealed warm 2700K cove lighting in the ceiling, soft daylight from the left window. Shot on a 24mm tilt-shift lens at eye level (1.2 m), symmetrical composition, straight vertical lines, natural shadows, true-to-life materials, magazine-quality, no people, no text, no logos, no watermarks."

S1 prompt: STYLE BLOCK + "Living room. Low curved sofa in camel boucle, round two-tier coffee table with a travertine top and cream base, round cream rug, small side table with a vase of dried flowers. Wide shot from the doorway. Keep all key furniture inside the central 9:16 area of the frame so it survives a phone crop. Aspect ratio 16:9."

S1-portrait: ask Gemini or ChatGPT to "recompose the same room as a 9:16 vertical image, same furniture and lighting, same camera height." Use the edit or reply feature in the same chat, not a new chat.

S2 prompt (in the same chat): "Same room and lighting. Move the camera forward and slightly left, closer to the sofa and coffee table, still eye level, details sharper. Keep every object identical."

S6 to S9 (in the same chat): "Keep everything exactly the same but change only the sofa fabric to [ivory boucle] and the wall panelling to [warm white]." Repeat for sage and cocoa.

**How to keep the room consistent (the biggest practical problem):**

- Always iterate inside one chat using the edit or reply tool. New chats drift in furniture shape and lighting.
- Write the style block once and reuse it verbatim.
- Generate extras and pick the best; reject anything with warped legs, melted textures, bent lines, strange reflections or nonsense text.
- Fix small flaws with the tool's edit or inpaint feature instead of regenerating the whole image.
- Never leave visible AI text on signs, books or screens. Ask for none.

### 2.3 Video with Omni (Google Vids)

- Open vids.new on a desktop browser, choose the AI video option, and upload S1 as the starting image. If a start-and-end-frame option exists, add S2 as the end frame; the Gemini API documentation lists first-and-last-frame interpolation for Omni, but check whether Vids exposes it.
- Prompt: "Slow, smooth dolly-in camera move through the living room from the doorway toward the sofa and coffee table. Keep furniture, colors and lighting unchanged. No people, no text, no morphing, no flicker. Steady speed, no shake. 24 fps."
- Choose 8 to 10 seconds if you can, and the highest resolution available (1080p is available in Vids).
- Pick the cleanest result. Watch it at full screen for flicker, warping and furniture changing shape. If it fails, spend the next clip carefully, since you have about three per month.
- Clips carry an invisible SynthID watermark. Keep a note of which assets are AI-made.
- If Omni credits run out: skip V1 and use the depth-parallax approach (2.4) on S1 and S2 instead. The site still works and still feels 3D.

### 2.4 Depth parallax for stills (zero video credits)

Generate a depth map for each still with an open-source depth estimator (for example Depth Anything, runnable in free Hugging Face Spaces or locally). Then the site displaces or shifts layers by depth as the pointer moves or the device tilts. This turns a photograph into a gentle 3D scene. Keep the effect subtle (a few pixels) to avoid stretching artifacts at edges. Save depth maps as 8-bit grayscale WebP.

### 2.5 Optimize before coding (run in Antigravity's terminal or locally)

These use ffmpeg, a free tool. The commands are standard; adjust paths.

Extract the hero frames (desktop):
`ffmpeg -i V1.mp4 -vf "fps=24,scale=1280:-2" -c:v libwebp -quality 72 frames/d_%04d.webp`

Extract smaller frames for phones:
`ffmpeg -i V1.mp4 -vf "fps=24,scale=720:-2" -c:v libwebp -quality 70 frames/m_%04d.webp`

Make a web video fallback:
`ffmpeg -i V1.mp4 -c:v libx264 -crf 24 -preset slow -movflags +faststart -an -pix_fmt yuv420p hero.mp4`

Stills: export AVIF and WebP at widths 640, 1024, 1600, 2400. Squoosh (free, in the browser) does this. Target under 150 KB for the first hero frame and under 250 KB for other above-the-fold images.

Aim for 96 to 144 frames in the hero sequence. Fewer frames, subsampled, still feels smooth when the code interpolates progress.

### 2.5.1 Folder structure

```
/public/img/{s1..s9}-{640,1024,1600}.{avif,webp}
/public/depth/{s1,s2,s3,s4}.webp
/public/frames/d_0001.webp ... and m_0001.webp ...
/public/frames/manifest.json   {"desktop":{"count":120,"w":1280,"h":720},"mobile":{"count":120,"w":720,"h":405}}
/public/brand/miracle-logo.svg
/public/fonts/*.woff2
```

---

## Part 3. MASTER PROMPT (paste into Antigravity or Bolt)

BEGIN MASTER PROMPT

You are a senior creative developer and UI/UX designer. Build a production-quality, static, 3D-feeling marketing website for **Miracle Design Studio**, an interior design and turnkey firm in Mumbai. This is a concept demo that the studio's owners will evaluate, so it must look premium, feel interactive, work on every device and convert visitors into WhatsApp enquiries.

### 1. Hard constraints (free-tier project)

- No paid services, no paid APIs, no backend, no database. Static output only, deployable on Cloudflare Pages or GitHub Pages.
- Stack: Vite, vanilla TypeScript, plain CSS with custom properties. Three.js is allowed only for optional 3D, loaded with dynamic import when needed. No UI framework unless essential.
- HTML-first: all content must exist in the HTML so search engines and slow phones see it. JavaScript enhances; it must never be required to read content or reach a CTA.
- Work in small steps. Before editing, state a short plan and wait for my "yes" on large changes. Do not rewrite files that do not need changing. Commit after each working step.
- Do not invent facts. Use only the data in `src/content.ts` (Section 3). Everything else is a labelled placeholder.

### 2. Real facts and placeholders

Real (publicly listed): name Miracle Design Studio; founders Bhavisha Kamdar and Paresh Kamdar; Mumbai; Google rating 5.0 from 44 reviews; philosophy "let the function of a space regulate its form"; services: residential, commercial and turnkey interiors; an existing YouTube channel @MiracleDesignStudio.

Placeholders (must render in visible brackets until confirmed): founding year [YEAR], project count [XX]+, WhatsApp and phone number [PHONE], studio address [ADDRESS], pricing, delivery weeks, testimonials, project details. A build check must fail the production build if any bracketed placeholder remains when `PROD=1`.

Create `src/content.ts` containing every text, number, link and image reference, so the site can be re-skinned for another client by editing one file.

### 3. Design direction

- Mood: warm, calm, quietly luxurious, tactile. Photography leads; interface stays quiet.
- Tokens: Linen #EEE6D9, Sand #D9C3A5, Cocoa #2A2420, Bronze #8A6A3F, Sage #8D9B86. Dark mode: bg #1B1613, text #F1E8DA, accent #D3AE78. Implement with CSS variables, `prefers-color-scheme`, and a `data-theme` override.
- Type: Fraunces (headings) and Instrument Sans (body), self-hosted WOFF2 subsets, `font-display: swap`, preloaded, with metric-matched fallbacks to avoid layout shift. Fluid type with `clamp()`. Body line length under 70 characters.
- Shapes: vary border radii by purpose (arched or asymmetric on feature panels, small on controls). Avoid identical rounded cards with the same shadow.
- Avoid generic AI-template tells: no all-caps eyebrow labels above every heading, no decorative gradients, no numbered markers except in the real process timeline, no arrow glyphs on buttons.
- Motion: only motion that responds to scroll or touch and helps understanding. No fade-slide entrance on every section. Respect `prefers-reduced-motion`.
- The memorable moment is the hero walk-through. Everything else stays quiet.
- Heading: "Form follows the way you live." Sub: "Design-and-build interiors for Mumbai homes and workspaces, led by Bhavisha and Paresh Kamdar."
- Logo at `/public/brand/miracle-logo.svg`; favicon is the symbol only.

### 4. Page structure and interactions

**Header:** logo left; WhatsApp button right; theme toggle. Becomes compact on scroll. On mobile, a sticky bottom bar with "WhatsApp" and "Call" (safe-area padded).

**Section 1. Hero (pinned scroll walk-through).**
- A pinned canvas (use CSS `position: sticky` inside a tall container, about 300svh) plays the frame sequence from `/public/frames` tied to scroll progress. Do not hijack native scrolling.
- Frame loader: load the first frame immediately as an `<img>` poster (LCP element), then load every 6th frame, then every 3rd, then the rest in idle time. Draw the nearest decoded frame.
- **Memory safety:** do not keep all frames decoded. Keep an LRU cache of about 40 decoded frames around the current position and release the rest. Decoded frames at 1280x720 are about 3.7 MB each; holding 120 would crash iOS Safari.
- Smooth progress with a small lerp; render only when progress changes, using requestAnimationFrame.
- Draw with "cover" scaling and a focal point so the sofa and table stay visible on portrait phones (frames are composed for a 9:16 center crop).
- Text states over the sequence at 0%, 40% and 80% progress. The WhatsApp CTA stays visible at all times.
- Fallbacks: if `prefers-reduced-motion`, Save-Data, a very slow connection, or image decode errors → show the static poster with a simple crossfade between S1 and S2 and no scroll tie. If no sequence exists yet, use the poster with subtle depth parallax.
- Pointer parallax (desktop) and gentle device-tilt parallax (mobile, only after a permission-free approach; skip tilt on iOS if a permission prompt is required) applied to the poster layers using depth maps. Keep it under 12 px of movement.

**Section 2. Trust strip:** 5.0 Google rating with 44 reviews (link to the Google listing), [YEAR] serving Mumbai, [XX]+ projects, "On-time handover" shown only if confirmed.

**Section 3. Plan my flat (functional tool).**
- Inputs: home type (1BHK, 2BHK, 3BHK, Villa), biggest need (Storage, Work from home, Pooja unit, Entertaining), budget band (Essential, Signature, Luxe).
- Output: a short starting point with layout advice for the chosen need, and a button that opens WhatsApp with a pre-filled message. No price numbers unless confirmed.
- Must work with keyboard and screen readers (radio groups with labels, live region for the result).

**Section 4. Finish switcher.**
- Default (Tier 1): four pre-rendered variants of the same living room (camel, ivory, sage, cocoa). Selecting a swatch crossfades the image. Add an evening-light toggle that crossfades to a warm-lit variant if available.
- Optional (Tier 2, later): a Three.js viewer with a CC0 GLB sofa, PBR materials and an HDRI from a CC0 source, dynamically imported only when the section is near the viewport. Auto-fall back to Tier 1 on low-end devices.

**Section 5. Process timeline:** six steps (consultation and brief, layout and 3D design, approvals and materials, civil and carpentry, finishing and styling, handover) with [X] weeks as placeholders. This is a true sequence, so numbered markers are appropriate.

**Section 6. Projects:** filterable grid (type: residential or commercial; size) with project detail pages. Each page: brief, area, budget band, timeline, before/after slider, materials, client quote, CTA. Until real photos arrive, show "Concept render" labels on AI images. Before/after slider must work by touch, mouse and keyboard.

**Section 7. Reviews:** link to the Google profile and room for real testimonials with name and area. No invented quotes.

**Section 8. Founders:** real photo placeholder, short story, experience (bungalows, housing schemes, commercial buildings, hospitals, hotels as publicly described).

**Section 9. FAQ:** accordion with timeline, payments, warranty, revisions, turnkey versus contractor. Use native `<details>`.

**Section 10. Final CTA:** name field, "Message us on WhatsApp", "Call the studio", address and hours placeholders, a static map image linking to Google Maps (no heavy iframe).

### 5. Responsive and cross-device requirements

- Mobile-first. Breakpoints: up to 479, 480 to 767, 768 to 1023 (tablet portrait), 1024 to 1439 (laptop), 1440 to 1919 (desktop), 1920 and up (large and ultrawide). Use fluid sizing and container queries where useful, not just fixed breakpoints.
- Use `svh`, `dvh` and `lvh` for viewport height. Never rely on `100vh` for mobile layout (iOS Safari toolbars).
- Respect safe areas: `viewport-fit=cover` and `env(safe-area-inset-*)` on fixed headers, sticky bars and full-bleed sections.
- Content max-width of about 1280 px with generous margins; on ultrawide screens, the hero canvas fills the screen but text stays in the center 60%.
- Art direction: use `<picture>` with portrait and landscape sources. Keep each hero composition inside a safe zone (center 9:16 area and center 16:9 area) so cropping at 4:3 (iPad), 16:10 (laptops and Macs), 16:9, 21:9 and 9:19.5 phones keeps the subject visible.
- Handle orientation change and window resize: recompute canvas size and focal point, debounced.
- Touch: targets at least 44x44 px, no hover-only interactions. Wrap hover styles in `@media (hover: hover) and (pointer: fine)`.
- Test viewports (width x height): 360x640, 375x667, 390x844, 393x852, 412x915, 430x932, 844x390 (landscape phone), 768x1024, 820x1180, 1024x1366, 1180x820 (tablet landscape), 1280x720, 1366x768, 1440x900, 1536x864, 1920x1080, 2560x1440, 3440x1440. Also approximate foldable viewports (narrow 344x882 and near-square 884x1104).
- Browsers: latest Chrome, Safari (macOS and iOS), Firefox, Edge, Samsung Internet. Use feature detection and graceful fallbacks, not user-agent sniffing.

### 6. Performance budgets

- Largest Contentful Paint under 2.5 s on a mid-range Android phone on 4G; Cumulative Layout Shift under 0.1; Interaction to Next Paint under 200 ms.
- Initial HTML+CSS+JS under about 150 KB compressed. Three.js and all heavy code load only when needed.
- Above-the-fold images: first hero frame under 150 KB (AVIF or WebP). Total initial transfer under about 1 MB.
- Reserve space for all media with width, height or `aspect-ratio`. Lazy-load below the fold; preload only the first hero frame and the primary font.
- Cap `devicePixelRatio` at 2 for canvases. Pause rendering when the tab is hidden or the section is off-screen (IntersectionObserver and `visibilitychange`).
- Add a simple frame-rate watchdog: if the hero drops under about 30 fps for 2 seconds, switch to the static poster mode.

### 7. Accessibility

- Semantic landmarks, a skip link, visible focus rings, logical heading order, alt text for meaningful images, `aria-hidden` for decorative canvases.
- Contrast at least 4.5:1 for text in both light and dark themes; check text over imagery with a scrim.
- Everything operable by keyboard. Live regions for tool results. Reduced-motion mode must be a complete experience.

### 8. SEO, analytics and compliance

- Static meta tags, Open Graph and Twitter cards with a 1200x630 image, canonical URL, sitemap.xml and robots.txt.
- JSON-LD `LocalBusiness` (name, founders, address, telephone, rating) using confirmed data only. Keep name, address and phone identical to the Google Business Profile.
- Make the title and headings include "Mumbai" and the founders' names to avoid confusion with an unrelated firm of the same name in Singapore.
- Analytics: Cloudflare Web Analytics or Microsoft Clarity (both free). Track clicks on WhatsApp, call, plan-tool completion, and project views. Add a short privacy notice and consent handling appropriate for India's data protection rules (verify obligations).
- The demo build must include `<meta name="robots" content="noindex">` and a small "Concept demo" footer note. Remove both only on real launch.

### 9. Known problems and required solutions

| Problem | Required solution |
|---|---|
| Scroll-scrubbed MP4 stutters and iOS blocks autoplay | Use the WebP frame sequence on canvas; video only as a muted, inline fallback |
| iOS Safari crashes from decoded frames | LRU cache of about 40 frames; lower resolution on phones |
| Huge image sequence slows first load | Poster first, progressive stride loading, mobile frame set, AVIF/WebP, lazy load |
| Layout shift when fonts or images load | Reserve space, preload primary font, metric-matched fallback fonts |
| iOS toolbar makes 100vh jump | `svh` and `dvh` units, test with toolbar shown and hidden |
| Notches and home indicators cover buttons | Safe-area insets on all fixed elements |
| Hover effects fail on touch | Hover media query; every action also works by tap and keyboard |
| Hero crop hides the subject on odd aspect ratios | Safe-zone compositions, focal-point cover drawing, art-directed `<picture>` |
| Low-end phone overheats or lags in 3D | Feature detection, FPS watchdog, static fallback, load Three.js only on demand |
| WebGL context lost | Listen for `webglcontextlost`, show static image, restore on `webglcontextrestored` |
| AI images look inconsistent room to room | One seed image, edit within one chat, shared style block, human review |
| AI image defects (warped legs, bad reflections, fake text) | Reject and regenerate, inpaint small areas, never use images with visible text |
| AI video flicker or morphing | Short camera-only move, choose best take, keep frame count modest, fall back to parallax |
| Omni free clips run out (about three per month) | Storyboard to a single hero clip; use depth parallax for everything else |
| Generated images presented as real projects | Label "Concept render"; replace with real photos before launch |
| Asset licensing | Record the source and licence of every font, model, texture and photo (Poly Haven CC0, Google Fonts open licence, own AI outputs per tool terms) |
| WhatsApp link fails or number is wrong | Use `https://wa.me/<number-with-country-code>?text=...`, test on phone and desktop, show the number as text as a fallback |
| Placeholders reach production | Build-time check fails when any `[...]` placeholder remains with `PROD=1` |
| JS-only content hurts SEO and slow phones | HTML-first content, progressive enhancement |
| Name confusion with a Singapore firm | Local SEO, structured data, founders' names, Google Business Profile link |
| Scroll hijacking frustrates users and fails accessibility | Native scroll with sticky pinning; never override wheel or touch events |
| Free-tier hosting limits (per-file size and file count; Vercel free is non-commercial) | Host on Cloudflare Pages or GitHub Pages; keep files small; check each host's current limits |
| Bolt or v0 free builds add branding or are public | Export the code to GitHub and deploy yourself |
| Cookie and privacy duties | Minimal analytics, clear notice, no unneeded personal data collection |
| Free AI quota exhausted mid-build | Small scoped tasks, plan-first, commit often, switch tools using the same repo |

### 10. Working rules to protect free credits

- Do not scaffold the whole site in one request. Build in the phases I give you.
- Ask for a plan first, then implement only what was approved.
- Do not re-read or rewrite the whole repository for small changes. Edit only the files involved.
- Do not generate images, logos or videos. I supply all assets. Use placeholder images with correct dimensions until real assets arrive.
- Run tests and screenshots only at the end of each phase and only at the viewports in Section 5.

### 11. Acceptance tests (must pass before I review)

- Lighthouse mobile: Performance 85+, Accessibility 95+, Best Practices 95+, SEO 95+ on the production build.
- No horizontal scroll at any listed viewport. No overlapping or clipped text.
- Hero works with scroll, with reduced motion, with JavaScript slow to load, and with images blocked.
- All CTAs reachable by keyboard and by thumb. WhatsApp message pre-fills correctly.
- Plan tool, finish switcher, before/after slider and FAQ work by touch, mouse and keyboard.
- No console errors. `PROD=1` build fails if placeholders remain.

END MASTER PROMPT

---

## Part 4. Phase prompts (run one at a time)

**Phase 1. Scaffold.** "Using the master prompt, create the Vite and TypeScript project, folder structure, design tokens, fonts, `content.ts`, header, footer and sticky mobile bar. Show a plan first. No hero logic yet."

**Phase 2. Static sections.** "Build sections 2 to 10 with real HTML content from `content.ts`, using placeholder images with the right aspect ratios. No scroll effects yet. Make them responsive at all required viewports."

**Phase 3. Hero sequence.** "Implement the hero frame-sequence engine with LRU cache, progressive loading, focal-point cover drawing, reduced-motion and Save-Data fallbacks, and the FPS watchdog. Use my frames in `/public/frames`. If none exist yet, build it against a placeholder sequence."

**Phase 4. Tools.** "Implement the Plan my flat tool and the finish switcher (Tier 1) with full keyboard and screen-reader support."

**Phase 5. Parallax and polish.** "Add depth-parallax to the stills using my depth maps, the before/after slider, and the theme toggle. Keep movement subtle and respect reduced motion."

**Phase 6. SEO, analytics, QA.** "Add meta, JSON-LD, sitemap, robots, noindex for the demo, analytics, the placeholder build check, and run the acceptance tests with screenshots at the listed viewports. Report failures, then fix them."

**Using Bolt instead:** paste the master prompt, then Phase 1 only. Free Bolt has a daily token cap, so do one phase per day, export to GitHub, and deploy elsewhere to avoid branding. Run the ffmpeg commands on your own computer; Bolt cannot process your video files.

---

## Part 5. Final checklist before pitching

- [ ] Real phone number and WhatsApp link tested on a phone and a desktop
- [ ] No placeholders visible except intentionally labelled demo items
- [ ] AI visuals labelled "Concept render"
- [ ] Tested on at least one real iPhone or iPad and one mid-range Android phone
- [ ] Hero works on slow 4G (use browser throttling)
- [ ] Demo has noindex and a "Concept demo" note
- [ ] Screen recording of the phone experience ready for the pitch

## Part 6. What to confirm with the studio after they respond

Founding year, address, phone and WhatsApp, project count, price bands, delivery timelines with real examples, testimonial permissions, founders' photos, real project photos and videos, and whether they want premium, mass-market or commercial clients first.
