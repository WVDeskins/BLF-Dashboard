# UI prototypes

Interactive prototypes for a crop-scanning analytics product: a company overview map, ranch and block scan summaries, sortable data tables with CSV export, and an account settings area.

Built with Next.js, React, Tailwind CSS, Radix UI, Base UI and lucide icons.

## Run it

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

- `/` opens the map prototype. Add `?crop=grapes`, `?device=mobile` or `?phase=long` to the URL to jump to a specific view.
- `/data/grapes` (also `blueberries`, `citrus`, `growth`) opens the data tables.

The product name and support link live in `lib/brand.ts`. All data is sample data.
