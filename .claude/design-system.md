# Skill: Kashmir Archive Design System

## Color variables — always use these, never hardcode

--slate-dark: #2A343C   (nav, footer, mission band)
--slate: #3E4D57
--linen: #E8E6D9        (page background, beige button)
--linen-dark: #DEDAD0
--white: #FAFAF8
--ink: #1A1C1B          (body text)
--ink-muted: #5A5C58
--ink-faint: #9A9C98
--red: #D93025          (accent, active states)
--green: #2D5A3D        (eyebrows, tags, hover borders)
--green-l: #4A7A5A
--border: #D0CEC4

## Text on dark/transparent sections

When a section has a dark overlay or dark background:

- Headings: #F0EDE4
- Body: rgba(240,237,228,0.72)
- Eyebrow labels: #4A7A5A
- Muted/meta: rgba(232,230,217,0.55)
- Borders: rgba(255,255,255,0.12)
- Buttons: border rgba(232,230,217,0.5), text #F0EDE4

## Book card pattern

- White background, 8px border-radius
- Border: 1px solid var(--border)
- Hover: translateY(-8px) scale(1.02)
- Hover border: 1px solid rgba(255,255,255,0.6)
- Hover shadow: 0 0 0 2px rgba(255,255,255,0.4), 0 16px 40px rgba(0,0,0,0.5)
- Shimmer on hover via ::after pseudo-element
- Clicking opens PDF: window.open('./pdfs/bookN.pdf')
- Cover placeholder on hover: background changes to var(--green)

## Section overlay pattern

Every transparent section needs:

- position: relative on the section
- ::before pseudo-element with position:absolute, inset:0, z-index:0
- All direct children: position:relative, z-index:1
- Correct rgba overlay value from the parallax table in CLAUDE.md

## Footer structure (finalised)

4 columns: Visit (bold h4) | Submit your Archive | Contact Us | About
Bottom row: newsletter input+button (left) | logo+sitename (right)
Newsletter input: semi-transparent border on dark bg
Logo: filter brightness(0) invert(1) — always white on footer

## Slider/carousel pattern

- 4 items visible, slide by 4
- Circular prev/next buttons: 46px, dark bg, green on hover
- Dots: 7px circles, white when active
- Transition: 0.45s cubic-bezier(0.25,0.46,0.45,0.94)
