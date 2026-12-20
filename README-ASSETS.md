# Miracle Design Studio: asset map

These files are already optimized. Do not rename them. Names are lowercase with hyphens on purpose (hosting servers are case-sensitive and spaces break URLs).

IMPORTANT FOR THE AI BUILDER: where this file and docs/MDS-3D-Build-Pack.md disagree on file names or folders, THIS FILE WINS. Do not generate, resize or convert any assets. Use only the files below.

## Folder map (everything the website loads lives in /public)

| File | What it is | Where it is used |
|---|---|---|
| public/brand/miracle-logo.svg | Demo logo (arches forming an m, with a spark) | Header, footer, favicon (symbol only) |
| public/img/living-landscape-1600.webp, -1024, -640 | Wide living room, 16:9 | Hero poster on laptops and tablets, social share image, project card, reduced-motion fallback |
| public/img/living-portrait-941.webp, -640 | Same room, vertical 9:16 | Hero poster on phones, reduced-motion fallback on phones |
| public/img/living-closeup-1600.webp, -1024 | Closer view of the sofa and table (the last frame of the video) | End state of the hero, finish switcher base, project card |
| public/frames/desktop/d_0001.webp ... d_0120.webp | 120 scroll-scrub frames, 1280x720 | Hero sequence on laptops and tablets |
| public/frames/mobile/m_0001.webp ... m_0120.webp | 120 scroll-scrub frames, 540x960 (centre crop) | Hero sequence on phones |
| public/frames/manifest.json | Frame counts, sizes and naming pattern | Read by the hero code |
| public/video/hero.mp4 | 8 s silent video, 1280x720 | Fallback only (not the main hero) |

## Notes
- The small AI sparkle watermark in the bottom-right of the original video was removed from the desktop frames and from hero.mp4. A faint smudge may be visible on the first frame; it is minor.
- The first desktop frame matches living-landscape closely but not exactly. Use d_0001.webp as the poster that sits on top of the sequence to avoid a visible jump.
- All images are AI-generated concept renders. Label them "Concept render" on the site until the studio's real photos replace them.
- Not yet made (later phases): depth maps, sofa/wall colour variants, bedroom and dining images. Use grey placeholder boxes with the right aspect ratio until they exist.

## First message to paste in Antigravity (before the master prompt)
"The project folder already contains public/ with all assets and docs/MDS-3D-Build-Pack.md. Read README-ASSETS.md and Part 3 (the MASTER PROMPT) of docs/MDS-3D-Build-Pack.md. Do not build anything yet. Reply with a short plan for Phase 1 only and wait for my approval."
