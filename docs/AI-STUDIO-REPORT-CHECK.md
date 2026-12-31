# AI Studio brief, checked against ATHAR 3.99.32

The brief assumes Tailwind, React and TypeScript. A search of `web/` finds none of them, so its class names and its compile check do not apply. Its aims were tested on all 222 pages, in Arabic by day at 320 px and English at night at 390 px.

| Brief | Found | Done |
|---|---|---|
| Text contrast 4.5:1 | Night: a few pages. Day: gold titles on the sky at about 2.6 | Titles, "Show all", badges and Golden pages darkened |
| Focus rings, indigo | A gold ring already shows on practically every control | Kept gold |
| ARIA | Chosen chips did not say so on 44 pages; two cards could not be opened from the keyboard | Both done for every page |
| No sideways scrolling | None at 320 px | Nothing needed |
| Radii `rounded-2xl`, `rounded-xl` | ATHAR has its own language: 22 px cards, round buttons | Not adopted |
| Indigo shadows | Clash with the living sky | Not adopted |
| Skeletons | Only the word "Loading…" | Soft skeleton, still under reduced motion |
| `transition-all` everywhere | Costs battery and animates layout | Not adopted; existing transitions kept |

Left alone on purpose: tajweed colours (a fixed convention, two to three to one on light cards), and the faint letters a child traces over. Words on pictures cannot be measured this way and were judged by eye.
