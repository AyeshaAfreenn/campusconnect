# Testing checklist

Run in headless Chromium, from `file://`.

- [x] All pages and detail routes load, with a heading and all images
- [x] Event search, category filter, date sort, empty state and clear
- [x] Registration, duplicate block, cancel (declined, Escape, confirmed)
- [x] Announcement search, category and important-only filters
- [x] Society join, duplicate block, leave, dashboard counts
- [x] Contact required fields, email check, success and reset
- [x] Orbit cards: rotate, drag without navigating, keyboard open
- [x] Card swap jumps to its society
- [x] Light mode, saved after reload, fallback reveal, reduced motion
- [x] Back to top, mobile menu
- [x] No sideways scrolling at 820, 390 and 320 px
- [x] No JavaScript errors and no external requests

## Fixed: reload bug
A registration was sometimes lost on reload (9 of 30 tries in headless Chromium). The theme script in the `<head>` of `index.html` read Local Storage early; it was removed and `js/theme.js` applies the saved theme. Retest: 0 lost in 30 tries each for registrations, memberships and theme; 64 of 64 functional checks passed (headless Chromium).

## Still to check by hand
- [ ] Safari, Firefox and a real phone
- [ ] Theme reveal against your reference video
