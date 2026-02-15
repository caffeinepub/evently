# Specification

## Summary
**Goal:** Create a single-page, responsive marketing website for “Evently” with the provided section content, a consistent non-blue/purple visual theme, program browsing (filter/search), and a demo-only contact form.

**Planned changes:**
- Build a single-page layout with top navigation and in-page scrolling to About, Program, Contact, Download, and Partner Program sections.
- Implement all provided sections and copy exactly as given: hero, events/program cards, features (Discover/Connect/Create/Manage), download CTA, partner program CTAs, and footer link groups.
- Create a cohesive design system (palette, typography, spacing, buttons, cards, section backgrounds) avoiding a blue/purple primary palette; ensure responsive layout with no horizontal overflow.
- Add Program browsing UI: category filter chips derived from event categories + a search input filtering by event title and organizer; include an empty state.
- Add a Contact section with a Name/Email/Message form, client-side validation, and a local non-sending confirmation message/toast behavior.
- Integrate generated static images under `frontend/public/assets/generated` (logo in navbar/footer, hero illustration, Play Store badge in download section, category icon set in program UI) with responsive sizing and alt text.

**User-visible outcome:** Visitors can scroll through a polished Evently landing page, browse events by category and search, see download/partner CTAs, and submit a validated contact form that shows a demo confirmation (without sending).
