# Bundle Builder — Implementation-Ready Design Specification

**Source of truth:** Figma file "Frontend Test Figma (Copy)" (duplicate of "Frontend Test Figma"), page **Bundle Builder**.
All values below were extracted programmatically from the Figma Plugin API (exact node data), not estimated.

> **Primary desktop reference: `Frame 1735`** (node `68:9663`) — per pinned comment #5 (Khaled Abdelrhem):
> *"This is a tablet suggested layout, please stick to Frame 1735 for the desktop design."*
> Frame 1736 = alternate single-column layout. iPhone frame = mobile.

---

## 1. Frames / Breakpoints

| Frame | Node | Size | Notes |
|---|---|---|---|
| **Frame 1735 (desktop — BUILD THIS)** | `68:9663` | **1440 × 1077** | 2-column: steps left + review sidebar right |
| Frame 1736 (alt single-column) | `70:14135` | 1440 × 1606 | steps full-width, review below |
| iPhone 13 & 14 - 35 (mobile) | `74:19845` | 390 × 1252 | accordions collapsed + review below |

### Frame 1735 grid
- Content area: side margins **122px** left/right.
- Left column (`Frame 8234`): **x=122, w=768**.
- Right sidebar (`Frame 1736` review): **x=919, w=399** → column gap **29px**.
- Both columns start at **y≈49**.

---

## 2. Design Tokens

### 2.1 Colors (exact, from node fills)

| Token | HEX | Usage |
|---|---|---|
| `primary` | **#4E2FD2** | selected card border, "N selected", review current prices, FREE, badges, financing pill, Checkout bg, Next-button border/text, carrot icons, links |
| `primary-70` | #4E2FD2 @ 70% opacity | selected card border (2px) |
| `surface` | **#EDF4FF** | step panel bg + review panel bg |
| `white` | #FFFFFF | cards, page bg |
| `heading` | **#0B0D10** | section headings, stepper qty |
| `text` | **#1F1F1F** | card titles, chip text, review heading, returns text |
| `eyebrow` | #484848 | "STEP N OF 4", "Review", "Save my system for later" |
| `muted` | **#6F7882** | struck prices (review/totals), icon strokes, "$12.99/mo" |
| `label` | #A8B2BD | group labels (Cameras / Sensors / accessories / plan) |
| `divider` | #CED6DE | review group divider strokes, minus icon, hub stepper border |
| `price-old` | **#D8392B** | compare-at prices on cards (red) |
| `price-current` | **#575757** | current prices on cards |
| `teal` | **#0AA288** | congrats line, shipping icon, selected variant chip border |
| `teal-tint` | #1DF0BB @ 4% | selected variant chip fill |
| `chip-border` | #CCCCCC | unselected variant chip border |
| `stepper-minus-border` | #E6EBF0 (2px) | minus button |
| `stepper-plus-bg` | #F0F4F7 | plus button fill |
| `stepper-plus-icon` | #525963 | plus icon |
| `plan-icon` | #E7EFFD fill / #0046C7 stroke | Cam Unlimited icon |
| `step-border` | #1F1F1F 1px | outer border of each step's content frame (per API; renders as hairline) |

Figma paint styles present in file: `core/wyze purple`, `New/CP-CPP/Purple 01`, `Gray-C/200…700`, `Gray-C/Obsidian`, `Gray-C/White`, `utility/white`, `utility/gray-70`, `Old/…`. No variables.

### 2.2 Typography

Font family: **Gilroy** (Regular, Regular Italic, Medium, SemiBold, Bold).
Exception: Checkout label = **TT Norms Pro Bold**.
(All sizes/line-heights/letter-spacing are exact node values.)

| Style | Font | Size | LH | LS | Color | Align |
|---|---|---|---|---|---|---|
| Eyebrow (expanded step / Review) | Gilroy Medium | 12 | 100% | **1.6px** | #484848 | left |
| Eyebrow (collapsed steps) | Gilroy Medium | 10 | 100% | 1.6px | #484848 | left |
| Section heading | Gilroy SemiBold | 22 | 100% | 0 | #0B0D10 | left |
| "N selected" | Gilroy Medium | 14 | 16px | 0 | #4E2FD2 | center |
| Card title | Gilroy SemiBold | 16 | 100% | 0.6px | #1F1F1F | left |
| Card description | Gilroy Medium | 12 | 130% | 0.6px | (not stored; visually #1F1F1F-family) | left |
| Save badge text | Gilroy SemiBold | 12 | auto | 0 | #FFFFFF | center |
| Variant chip text | Gilroy Medium | 10 | 100% | 0.6px | #1F1F1F | left |
| Stepper qty (cards) | Gilroy Medium | 16 | 20px | 0 | #0B0D10 | left/bottom |
| Next button label | Gilroy SemiBold | 18 | 24px | 0% | #4E2FD2 | center |
| Review item name | Gilroy Medium | 14 | 16px | 0.5% | #0B0D10 | left |
| Review struck price | Gilroy Medium | 14 | 16px | 0.5% | #6F7882 | right · strikethrough visually (not stored in node) |
| Review current price / FREE | Gilroy SemiBold | 14 | 16px | 0.5% | #4E2FD2 | right (FREE: center) |
| Review stepper qty | Gilroy SemiBold | 14 | 16px | 0 | #0B0D10 | left |
| Group label | Gilroy Regular | 12 | 16px | 3% | #A8B2BD | left |
| "Cam Unlimited" | Gilroy Bold | 16 | 100% | −0.2% | mixed: "Cam" dark + "Unlimited" purple (range styling) | left |
| Financing pill text | Gilroy Medium | 12 (sidebar) / 16 (1736) | auto | **−5%** | #FFFFFF | left |
| Struck total | Gilroy Medium | 18 (sidebar) / 22 (1736) | 20px | 0.25% | #6F7882 | right |
| Final total | Gilroy Bold | 24 (sidebar) / 28 (1736) | 32px | −0.125% | #4E2FD2 | right |
| Congrats line | Gilroy SemiBold | 12 (sidebar) / 14 (1736) | 100% | −0.056px | #0AA288 | center |
| Checkout label | **TT Norms Pro Bold** | 17 | auto | 0 | #FFFFFF | center |
| Save my system for later | Gilroy Regular Italic | 14 | 120% | −0.016px | #484848 | center · underlined visually |
| Returns text (1736 only) | (family not stored) | 18 | 110% | 0.6px | #1F1F1F | left |

### 2.3 Radii
Panels & cards **10** · product images & thumbnails **5** · Checkout button **4** · Next button **7** · Save badge **10** · financing pill **3** · stepper & its buttons **4** · variant chips **2** · carrot icons 0.5.

### 2.4 Effects
None anywhere (no shadows/blur/opacity < 1).

---

## 3. Desktop layout — Frame 1735 (1440×1077)

### 3.1 Left column (768px) — vertical stack, `gap: 13`

**Step 1 panel (expanded, `Frame 538`):** bg #EDF4FF, r10, padding-top 15.
- Eyebrow row: padding-x 15, "Step 1 of 4".
- Content `Frame 25`: border #1F1F1F 1px, padding **15/15/20/20**, `gap: 15`:
  - **Header row** (SPACE_BETWEEN): [icon 26×26 + 8 + "Choose your cameras" 22px] · [gap 4] "2 selected" 14px + carrot-up 12×12.
  - **Cards grid** `gap: 15`, two rows (`gap: 15` between cards):
    - Row 1 (h=159): Card 1 (361.5w) + Card 2 (361.5w)
    - Row 2 (h=173): Card 3 + Card 4
    - Row 3: Card 5 **360×166 centered**
  - **Next button** `Button dialog paints`: 242×39, centered, transparent bg, **border #4E2FD2 1px, r7**, padding 24/5, label "Next: Choose your plan".

**Product card (horizontal):** white, r10, padding 11, image→content gap **19** (cards 1–2) / **13** (cards 3–5).
- **Selected state:** border **#4E2FD2 @70%, 2px**. Unselected: no border.
- Image: 101×137 (cards 1–2), 100×151 (card 3), 101×101 (cards 4–5), r5, bitmap fill.
- Save badge: overlay top-left of image, HUG (pad 6/2), bg #4E2FD2, r10, text 12px SemiBold white.
- Content stack `gap: 10`: [title+desc block `gap: 8`] → [variants row `gap: 6`] → [bottom row].
- Bottom row: stepper (80×35, pad-y 4, inner gap 10) + price column (right-aligned, `gap: 3`).
  - NOTE: cards 1–2 use row gap 10; cards 3–5 use **46** (design inconsistency — normalize to one).

**Stepper:** minus 20×20 (white bg, #E6EBF0 2px border, r4, icon #CED6DE) · qty · plus 20×20 (#F0F4F7 bg, r4, icon #525963). Hub row variant: buttons #F1F1F2 bg + #CED6DE 1px border.

**Variant chip:** h26, r2, 0.5px border, pad-x 5 (selected: 3), pad-y 1, row `gap: 6`.
- Selected: fill #1DF0BB@4%, border **#0AA288**. Unselected: white, border #CCC.
- Content: thumb 28×28 r5 + 10px Medium label. Chips per product: v4 = White/Grey/Black; Pan v3, Floodlight, Battery = White/Black; Doorbell = none.

**Collapsed step (Steps 2–4):** h 82/81/81, padding 15/20, [icon 26 + 8 + title 22px] left, carrot-down 12×12 right. Titles: "Choose your plan" (icon: HMS logo), "Choose your sensors", "Add extra protection".

### 3.2 Review sidebar (399px) — bg #EDF4FF, r10, pad-top 15
- Eyebrow row (pad-x 15): "Review".
- Content (390w, padding 20/20/20/31, `gap: 10`):
  - **Header** `gap: 5`: "Your security system" (22 SemiBold #1F1F1F, LS 0.6) + subtitle (14 Medium, #1F1F1F @75%, LH 130%): "Review your personalized protection system designed to keep what matters most safe."
  - **Groups** (`gap: 10`; each group: pad-top 15, label 12px #A8B2BD, gap 8, rows `gap: 12`, **divider stroke #CED6DE** around group):
    1. **Cameras** (h133): 2 rows (h41, gap 12)
    2. **Sensors** (h128): Motion row + Hub row (h40)
    3. **accessories** (h80): MicroSD row
    4. **plan** (h71): Cam Unlimited row (icon 20×24 + gap 3)
    5. shipping row (h56, **no label**): delivery icon 29×29 (#0AA288) + "Fast Shipping"
  - **Review row anatomy:** thumb 41×41 r5 + 12 + name (14px, wraps to 2 lines when long) … stepper 72×28 (SPACE_BETWEEN, pad-y 4, buttons 20×20, qty 14 SemiBold) + 16 + price stack (struck over current, gap 0, right).
  - **Bottom block** (`gap: 8`):
    - Badge row (h78, SPACE_BETWEEN): Satisfaction badge image 78×78 · right column (align-end, `gap: 8`): financing pill (bg #4E2FD2, r3, pad 8/5, "as low as $19.19/mo") + totals row (`gap: 8`, baseline): ~~$238.81~~ 18px + **$187.89** 24px Bold #4E2FD2.
    - Congrats (pad-top 10): "Congrats! You're saving $50.92 on your security bundle!" 12px #0AA288 centered.
    - **Checkout** button: 350×48, bg #4E2FD2, r4, pad 16/13, label 17px TT Norms Pro Bold white.
    - "Save my system for later" 14px Italic #484848 centered (underlined).

> Frame 1736's review block (486w) additionally shows: badge **131×131**, returns text 18px ("30-day hassle-free returns — If you're not totally in love with the product, we will refund you 100%."), pill 16px, totals 22/28px, congrats 14px. In Frame 1735's sidebar the returns text is absent (only pill + totals beside badge).

---

## 4. Data model (exact)

### Products (Step 1 cards)
| # | Product | Badge | Description (exact string) | Variants | Card price | Card compare-at | Initial qty | Initial variant |
|---|---|---|---|---|---|---|---|---|
| 1 | Wyze Cam v4 | Save 22% | The clearest Wyze Cam ever made. Learn More | White, Grey, Black | **$27.98** | ~~$35.98~~ | **1** | White |
| 2 | Wyze Cam Pan v3 | Save 12% | 360° pan and 180° tilt security camera. Learn More | White, Black | **$34.98** | ~~$39.98~~ | **2** | White |
| 3 | Wyze Cam Floodlight v2 | Save 22% | 2K floodlight camera with a 160° wide-angle view for your garage. Learn More | White, Black | **$69.98** | ~~$89.98~~ | 0 | — |
| 4 | Wyze Duo Cam Doorbell | — | Two cameras. Two views. Double the porch protection. Learn More | — | **$69.98** | — | 0 | — |
| 5 | Wyze Battery Cam Pro | — | Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.  Learn More | White, Black | **$89.98** | — | 0 | — |

Card price styles: current 16px Gilroy Regular #575757; compare-at 16px Gilroy Regular **#D8392B** (strikethrough), right-aligned, stack gap 3.

### Review panel line items (initial state)
| Group | Item | Qty | Struck | Current | Thumb |
|---|---|---|---|---|---|
| Cameras | Wyze Cam v4 | 1 | ~~$35.98~~ | **$27.98** | same as card 1 |
| Cameras | Wyze Cam Pan v3 | 2 | ~~$57.98~~ | **$47.98** | `image 13` |
| Sensors | Wyze Sense Motion Sensor | 2 | — | **$59.98** | motion thumb |
| Sensors | Wyze Sense Hub (Required) | 1 | ~~$29.92~~ | **FREE** | hub thumb |
| accessories | Wyze MicroSD Card (256GB) | 2 | — | **$41.96** | microSD thumb |
| plan | Cam Unlimited | — | ~~$12.99/mo~~ | **$9.99/mo** | vector icon |
| — | Fast Shipping | — | ~~$5.99~~ | **FREE** | delivery icon |

**Totals:** compare ~~$238.81~~ → **$187.89** · "Congrats! You're saving **$50.92** on your security bundle!" · "as low as **$19.19/mo**".
Math checks: 27.98+47.98+59.98+0+41.96+9.99+0 = **187.89** ✓ · 35.98+57.98+59.98+29.92+41.96+12.99 = **238.81** ✓ (shipping & current-hub excluded from compare sum).

### ⚠️ Design inconsistencies (implement as-is per surface, but know they exist)
1. **Pan v3 unit price differs between card ($34.98) and review ($47.98 ÷ 2 = $23.99).**
2. Badge "Save 12%" on Pan v3 — actual card discount is 12.5% (34.98/39.98); "Save 22%" on v4 = 22.2% ✓; Floodlight "Save 22%" = 22.2% ✓.
3. Motion sensor has no struck price but its $59.98 counts fully in BOTH totals.
4. Stepper→price gap: 10px (cards 1–2) vs 46px (cards 3–5).
5. Card-2 stepper minus button fill #F0F4F7 (others white + #E6EBF0 border).
6. Group labels lowercase "accessories"/"plan" in sidebar vs "Home monitoring plan" on mobile.
7. Mobile shows "N selected" counts with carrot-**up** on all four collapsed accordions.

---

## 5. Mobile (390×1252) — summary
- "Let's get started!" title (≈21,31, w348 h35).
- 4 collapsed accordion rows (h75/85/80/80, gap 5) each with "N selected" + carrot-up: cameras 2 · plan 1 · sensors 2 · protection 1.
- Review panel (same component as sidebar, 350w content): label "Home monitoring plan".
- No Next/step CTAs visible.

## 6. Frame 1736 (alt) — differences
- Single column 1213px (margins 105/122): 5 vertical cards in ONE row (225×331 each, gap 15, image top), CTA "Next: Choose your sensors" (266×39).
- Review below (1213w): items left (552w) + badge/returns/totals/checkout right (486w).

## 7. Interactions to implement
1. Accordion expand/collapse per step (carrot up/down, eyebrow stays).
2. "N selected" = count of distinct selected lines in that step; header shows carrot-up when open.
3. Card select/deselect → purple 2px border; adds/removes review line (default qty 1).
4. Variant chip selection (single-select, teal style) — per card.
5. Steppers everywhere (min 0; qty 0 = deselect on cards; review rows hide at 0).
6. Review totals recompute: current = Σ qty×unit-current (+plan), compare = Σ qty×unit-compare (+hub struck, +plan struck); savings = difference; financing pill static text.
7. "Next: Choose your plan" CTA → advances accordion focus.
8. Checkout / "Save my system for later" — visual only in scope.
9. "Learn More" — link styled purple inside description text.

## 8. Assets (exported → `./assets/`)
- `products/`: wyze-cam-v4.png, wyze-cam-pan-v3.png, wyze-cam-floodlight-v2.png, wyze-duo-cam-doorbell.png, wyze-battery-cam-pro.png (@3x)
- `thumbs/`: thumb-wyze-cam-v4 / -pan-v3 / -sense-motion / -sense-hub / -microsd (41×41 @3x)
- `variants/`: variant-cam-v4-white / -grey / -black (28×28 @3x)
- `icons/`: icon-step-cameras / -plan / -sensors / -protection / -shipping (@3x)
- `satisfaction-badge.png` (78×78 @3x)
- Figma image hashes (if re-export needed at other sizes): v4 `7377c4c0…`, pan `6e1650a4…`, motion `c5d210d5…`, hub `822f111b…`, microSD `9f076fc4…`, doorbell `0d7c4e54…`, battery `25ced552…`, badge `991e1497…`
- Reference screenshot: `reference/full-page-screenshot.png`

## 9. Not available / assumptions
- Card-description text color + "Cam Unlimited" range colors + returns-text font family: not stored on the nodes (use #1F1F1F family / visual match).
- Strikethrough on struck prices: rendered visually in Figma but `textDecoration` absent from node data — apply `line-through`.
- Exact font files: Gilroy & TT Norms Pro are commercial — use licensed webfonts or closest free fallbacks (e.g. system stack) per assignment rules.
