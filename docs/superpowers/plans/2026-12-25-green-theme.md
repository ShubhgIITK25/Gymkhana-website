# Green theme implementation plan

**Goal:** Build the design in `docs/superpowers/specs/2026-12-25-green-theme-design.md`.
**Architecture:** Shared tokens in `app/theme.css`; one header, footer and page banner used by every page; home page split into one component per section, fed by `public/content`. Inner pages change mainly through the tokens they already use.
**Tech stack:** Next.js 16, React 19, plain CSS.

## Review focus
- Sub-path hosting: no image, link or puzzle photo may miss the base path.
- Reduced motion: intro, motto, filmstrip and slide-ins must all be still, with content visible.
- No JavaScript yet or slow: slide-in content must not stay hidden.
- Keyboard and phone: menus, drawer, dialogs and puzzle must work without a mouse.
- Search with no match, odd characters or an empty box must show a clear message.

## Tasks
- [x] 1. Theme tokens, fonts, reset, images in `public/content/images/home`.
- [x] 2. `SiteHeader`, `SiteFooter`, `/search` with `lib/search-index.ts`.
- [x] 3. Home sections in `components/home-*.tsx` and `app/home-page.css`; content in `home/content.json`.
- [x] 4. `PageBanner` in both page frames; retune inner-page styles; council colour as accent.
- [x] 5. Check every route at desktop and phone widths: status, console errors, sideways scroll, broken images, dead links.
- [x] 6. Lint, type check, normal build and GitHub Pages build.
