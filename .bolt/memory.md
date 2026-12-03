# Project memory

## Product intent & audience

- Educational site: homepage + Learning Guide (tutorials) with exam-prep content; 13-chapter "Exam Preparation Tutorial" and five domain lessons (each with Key concepts, Worked example, Quick check), plus FAQ and dashboard-style pages.
- Site appears to be an exam-prep study aid; audience likely students on both desktop and mobile.

## Brand personality & voice

- Clean, concise, polished, easy to use — refined without being flashy.
- Creator identity: "alkaria999"; has a Buy Me a Coffee page for credit/support.

## Visual design & UX direction

- Light + dark mode supported; dark mode adapted for new components.
- Accent: warm orange for creator credit pill (cup icon + "by alkaria999") in every page topbar, top-right; pill collapses to just cup icon on small screens; lift-on-hover.
- Learning Guide styling: centered gradient-accented welcome hero; dark-gradient feature card for the tutorial source section with white text; chapters as collapsible rows with animated chevrons and right-aligned page numbers; domain lessons use icons in headings (domain, Key concepts, Worked example, Quick check), gradient bullet dots on concept terms, framed answer box for quick checks, hover lift.
- Cards site-wide: smooth hover elevation; hero title scales responsively; FAQ entries as rounded cards with rotating chevron (FAQ toggle logic lives in dashboard.css — avoid duplicating FAQ styles in styles.css).

## Decisions, constraints & rationale

- Site deploys as pure static files on Netlify (no package.json, no build step); removed the `npm run build` command from netlify.toml so Netlify publishes files as-is. Keep the build command empty if the stack stays static.
- netlify.toml retains config-driven redirects (/settings, /profile → /tutorials.html) and security/cache headers (CSP allowing chart.js and html2pdf CDNs); these were validated and left untouched.
- Reuse existing FAQ toggle logic in dashboard.css instead of redefining styles in styles.css to prevent conflicts.
- Caught and fixed a regression where a hero edit clobbered the `.grid-2` rule; verify grid rules after broad style edits.
- Careful with multi-batch edits — a stray placeholder edit was once introduced and removed. All changed scripts pass syntax checks after edits.

## Open questions & assumptions

- Exact Buy Me a Coffee URL is embedded but user-provided ("coffielink"); confirm it points where intended.
- Responsive behavior of collapsible chapter rows on very small screens not yet verified.
- Whether other pages need the same lesson-card treatment as the Learning Guide is undecided.