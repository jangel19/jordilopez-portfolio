# Portfolio design tokens

The deployed portfolio supplied the navy palette, grid, and layout. Commits `3991bef`, `2a2d6ed`, and `3875246` show the history of the contours, hero, focus styling, and typography. The site uses a single dark navy theme with white text and a pale blue accent.

| Role | Color |
| --- | --- |
| Page | `#0a0e27` |
| Panel | `#10172d` |
| Translucent surface | `#ffffff06` |
| Headings | `#e8eaf0` |
| Body | `#c6ccd7` |
| Secondary text | `#a5adbc` |
| Accent | `#a8c5ee` |
| Divider | `#344259` |
| Grid | `#e8eaf008` |

- Inter for prose, with system monospace for headings, navigation, and labels. The hero heading uses 30, 36, and 60 px across its breakpoints. Section headings use 30 and 36 px, with 16 px body text.
- The page uses a 72 rem content shell, 24 px gutters, 56 px section padding (40 px on phones), a 64 rem hero text area, and a 40 px background grid.
- Fault leads in a full-width card with monospace results. Owell and PhysioRecovery keep the two-column photo layout and 224 px images.
- The accent is used for links, focus, card rules, timeline markers, the hero dot, and technical diagrams. Contours appear at the outer edge of the hero. The optional amber highlight scope is documented in the README.
