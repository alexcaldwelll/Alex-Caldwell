# Opening and portfolio implementation plan

Goal — Open directly on the road and add a portfolio with the user's supplied experience and verified public project links.

Architecture — Extend the existing React routes with a lazy PortfolioPage and prerender it for direct GitHub Pages visits. Reuse the existing story with a short scroll invitation.

Spec — docs/superpowers/specs/2026-12-02-opening-and-portfolio-design.md

## Task 1 — Opening

- [x] Remove the duplicate OpeningPoster from StoryExperience, retaining DesktopStory's loading and static poster.
- [x] Add the scroll invitation to both opening presentations, fade it with scroll, and ensure it is visible on the first screen.
- [x] Verify initial geometry, scroll progress, existing city drawing and mobile fallback. Commit.

## Task 2 — Portfolio

- [x] Add a typed content file with supplied projects, research and leadership. Include Cathlete and Migraine Tracker source/demo URLs, LabelTrace source, and Portfolio Insights source/demo. Mark the endurance planner in development with its link pending.
- [x] Add a simple responsive PortfolioPage with semantic sections, dates, descriptions and links. Add primary navigation and lazy client/static server routes.
- [x] Extend prerender styles, local preview routing and deployment smoke checks for /portfolio. Update existing navigation and prerender assertions for the requested changes.
- [x] Run lint, types, unit, asset, production and browser checks. Review mobile and desktop screenshots. Commit.

## Task 3 — Publication

- [x] Push the source branch, update the README with the portfolio route, and publish the prefixed production files to the existing gh-pages branch.
- [x] Verify the public homepage, portfolio, Blog and direct route loading. Report the public link and any pending project URL.

Review focus — Direct portfolio visits retain styles without JavaScript. Project links use public source URLs. Dates and research status follow the supplied text. The first viewport contains the road and invitation before any scrolling. Existing city transitions and static fallbacks continue to work.

Public verification passed on December 2, 2026. GitHub Pages release bf2a463 publishes source 4633bb5. Home, Portfolio, Blog and a post load without JavaScript. Desktop opening, invitation fade, portfolio navigation and styling, mobile opening and direct portfolio visits passed without browser errors.
