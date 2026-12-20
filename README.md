# Next Build PCs

Website for Next Build, a custom PC building business in Cambridge, Ontario. Custom PCs, desk setups, sim rigs and repairs.

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS 3. The UI uses the same liquid glass design system as [joelkayy.com](https://joelkayy.com): one set of CSS tokens, dark by default, with a light theme.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, also type checks
```

The contact form sends through EmailJS. Put these in `.env.local`:

```
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
```

## Where things live

```
src/
├── app/
│   ├── globals.css        # Design tokens + glass, button, chip, form and motion styles
│   ├── layout.tsx         # Fonts, metadata, no-flash theme script, wallpaper, header, footer
│   └── page.tsx           # Section order
├── components/
│   ├── Header.tsx         # Floating glass nav, sliding lens, mobile sheet
│   ├── Hero.tsx           # Photo hero (separate dark/light photo) + stats
│   ├── Services.tsx       # Service tabs + "how it works"
│   ├── Gallery.tsx        # Build grid, filters, build detail sheet
│   ├── About.tsx
│   ├── Testimonials.tsx   # Hidden until real reviews are added
│   ├── Contact.tsx        # EmailJS form + contact details + map
│   ├── Footer.tsx
│   ├── Segmented.tsx      # iOS style segmented control used by Services + Gallery
│   ├── SectionHeader.tsx
│   ├── Wallpaper.tsx      # Grid + aurora background
│   ├── LiquidCards.tsx    # Adds liquid glass refraction to every .glass-card
│   └── icons.tsx
├── contexts/ThemeContext.tsx
└── lib/
    ├── builds.ts          # Every gallery build (specs, price, photo count)
    ├── reviews.ts         # Real customer reviews go here
    ├── liquidGlass.ts     # Liquid glass refraction (SVG displacement map) for nav, tabs and cards
    └── ui.ts              # Contact details + small shared helpers
```

## Common edits

**Add a build.** Put its photos in `public/images/builds/custom-pcs/` as `NextBuild<id>-1.jpg`, `NextBuild<id>-2.jpg`, and so on. Then add an entry to `src/lib/builds.ts` with that `id` and the number of photos in `photos`.

**Add reviews.** Add entries to `src/lib/reviews.ts`. Only use real customer reviews you have permission to post. The section shows up on its own once the list isn't empty.

**Change contact info.** Edit `contact` in `src/lib/ui.ts`. The header, contact section and footer all read from it.

**Change colours.** Edit the variables at the top of `src/app/globals.css`. `:root` is dark mode and `:root[data-theme="light"]` is light mode. `--tint` is the accent colour (Claude-style orange), and the backgrounds use warm greys.

## Deployment

It's a standard Next.js app, so `npm run build` then `npm start`, or push to a host like Vercel.
