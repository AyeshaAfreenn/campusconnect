# CampusConnect

University life management platform for the fictional Northbridge University.

## Setup
1. Unzip the project.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox or Safari).

No installation, build step, server or internet connection is needed.

## Structure
- `index.html` — shared header, sidebar, dialogs and script loading
- `css/themes.css` — fonts and Vice City colour roles (dark and light)
- `css/style.css`, `css/animations.css`, `css/responsive.css`
- `js/data.js`, `app.js`, `auth.js`, `storage.js`, `navigation.js`
- `js/theme.js` — light/dark ink reveal
- `js/animations.js` — orbit cards, card swap, spotlight/tilt, Motion reveals
- `js/pages.js`, `events.js`, `announcements.js`, `societies.js`, `contact.js`, `dashboard.js`
- `assets/` — logo, illustrations, font and Motion (bundled, so it works offline)

## Features
- Home, Events, Announcements, Societies, Facilities, Contact and Dashboard
- Search, filters, date sorting, event details, registration and society membership with duplicate prevention
- Confirmation before cancelling a registration or leaving a society
- Saved in Local Storage: registrations, memberships, contact messages, filters and theme
- Contact form validation (messages are saved in this browser only, not sent)

## Design
- Based on the supplied PathWise Vice City reference: glass panels, colour orbs, orbit rings, pill buttons
- React Bits-style effects rewritten in plain JavaScript: orbit cards (home), card swap (societies), spotlight and tilt cards
- Magic UI-style shimmer, border beam, marquee and meteors; blur-in and rotating headline text
- Motion (motion.dev) for page fades, scroll reveals and counters
- Reduced-motion preference turns the animations off

## Notes
- The pictures are original vector illustrations, not photographs.
- The theme reveal follows the written "ink wipe from the toggle" description. No reference video was supplied.
- Dates are calculated from today, so the demo does not look out of date.
