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

- Reuse existing FAQ toggle logic in dashboard.css instead of redefining styles in styles.css to prevent conflicts.
- Caught and fixed a regression where a hero edit clobbered the `.grid-2` rule; verify grid rules after broad style edits.
- Tutorial page uses chapter wrapper markup + icons in section headings; a stray placeholder edit was introduced and removed — careful with multi-batch edits.
- All changed scripts pass syntax checks after edits.

## Open questions & assumptions

- Exact Buy Me a Coffee URL is embedded but user-provided ("coffielink"); confirm it points where intended.
- Responsive behavior of collapsible chapter rows on very small screens not yet verified.
- Whether other pages need the same lesson-card treatment as the Learning Guide is undecided.