# RackSpot Audit

Next.js 15 port of the RackSpot audit funnel mockups. Five interactive screens that simulate the data-center audit experience for `gigas.com`, end-to-end.

## Flow

```
/                         → redirect to /audit
/audit                    → landing page, URL form
/report/[id]?state=running → animated progress (~30s, auto-advances)
/report/[id]              → teaser (3 surfaces visible, 5 locked)
/signup?audit=[id]        → magic link + Google OAuth
/report/[id]?unlocked=true → full report (all 8 surfaces, radar, revenue model)
```

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 3.4 with the mockup palette (navy/teal/amber/red)
- Inter + JetBrains Mono via `next/font/google`
- `lucide-react` for icons
- No backend, no auth — all data is mocked in `lib/mock-data.ts`

## Develop

```bash
npm install
npm run dev          # localhost:3000
npm run build && npm run start
```

## Project shape

```
app/
  layout.tsx          fonts, metadata
  page.tsx            redirect → /audit
  audit/page.tsx      Screen 2 (landing)
  report/[id]/
    page.tsx          router: progress | teaser | full report
    progress.tsx      Screen 3 (animation)
    teaser.tsx        Screen 4
    full-report.tsx   Screen 6
  signup/page.tsx     Screen 5

components/
  brand-mark.tsx
  progress-ring.tsx
  server-rack.tsx
  surface-card.tsx
  quick-win-item.tsx

lib/
  audit-steps.ts      7-step progress definitions + facts + page list
  mock-data.ts        gigas.com audit data (score 34, 8 surfaces, 5 quick wins, 3 competitors, €127,400 revenue model)
```

## Notes

- Progress animation duration is ~30s; tune in `lib/audit-steps.ts` to lengthen for production.
- Radar chart is a hand-rolled 6-axis hexagon SVG (the 8 surfaces are abbreviated visually — see brief).
- Locked surfaces use `filter: blur(3px)` + a gradient overlay (matches mockup exactly).
- Sticky/floating CTAs and the FAQ accordion behaviour are preserved from the original mockups.
