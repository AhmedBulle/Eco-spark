## Plan: Build /projects page

### Files

1. **`src/pages/Projects.tsx`** (new) — full page, same chrome (Nav + Footer on `bg-navy-deep`) and visual language as /about (white cards, `border-l-4 border-l-spark`/`#d35c3c`, brand-blue `#262262` body copy, orange section labels with spark line).
2. **`src/App.tsx`** — import Projects and add `<Route path="/projects" element={<Projects />} />`.
3. **`src/components/site/Nav.tsx`** — change Projects link `to="/#projects"` → `to="/projects"` (desktop + mobile lists).

### Page sections (top → bottom)

1. **Hero** — `bg-[#262262]`, white heading "Our Projects", subtext "Delivering Excellence Across Kenya", spark accent line + uppercase chip ("Featured Work") to match About header treatment.
2. **Stats strip** — 4 white cards in a responsive grid (2 cols mobile, 4 cols lg), `border-l-4 border-l-[#d35c3c]`, value in orange display font, label in `#262262`. Values: 7 / KES 11.15M+ / 100% / Zero.
3. **Filter bar** — sticky-feeling pill row, categories: All, Energy Audit, Electrical Installation, Hospitality, Residential, Commercial. Active = `bg-[#d35c3c] text-white`; inactive = `border border-[#262262] text-[#262262] bg-white`. Uses `useState` to filter cards.
4. **Project grid** — `grid lg:grid-cols-2 gap-6`, all 7 projects from spec.
   - Card: `bg-white shadow-sm rounded-xl border-l-4 border-l-[#d35c3c] p-6`
   - Top row: orange category badge + green "Completed" status badge
   - Title: `text-[#262262] font-bold text-xl`
   - Client: `text-[#d35c3c] font-bold`
   - Location | Value: two-column meta row
   - Scope paragraph: `text-[#262262]`
   - Achievements: list with orange `›` bullet, `text-[#262262]` text
5. **CTA** — `bg-[#262262]`, white heading "Ready to Start Your Project?", subtext "Partner with Ecospark. Power your Future.", orange "Get In Touch" button linking to `/contact`.

### Technical notes

- Data lives as a typed `projects` array constant inside `Projects.tsx` (7 entries from the spec, verbatim).
- Filtering: `const [active, setActive] = useState("All")`; `projects.filter(p => active === "All" || p.category === active)`.
- No new deps, no backend, no token changes. Tailwind arbitrary values (`bg-[#262262]`, `text-[#d35c3c]`, `border-l-[#d35c3c]`) used to match existing About/service pages exactly.
- Note: there is no `/contact` route yet; the CTA will link to `/contact` as requested (will resolve to the catch-all/404 until that page is built). If you'd prefer `/#contact` (existing home anchor) say so and I'll switch.

### Out of scope

- No edits to `About.tsx`, service pages, or shared `ServicePageLayout`.
- No new images — cards are text-only per spec (no image field listed).
- Not creating a `/contact` page.

Approve and I'll implement.