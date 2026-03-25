

## Plan: Fix Horizontal Scrollbar

### Problem
A horizontal scrollbar appears on the page, likely caused by marquee animations (HeroMarquee, ImageMarqueeStrip) or full-width elements extending beyond the viewport.

### Fix
**File:** `src/index.css`
- Add `overflow-x: hidden` to the `body` rule in the base layer
- This prevents any content from causing horizontal scroll on any device/screen size
- The marquee components already have `overflow-hidden` on their containers, but content can still cause body-level overflow during animation

This is a single-line CSS addition — no other files need changes.

