# BurnRate — Build Walkthrough

## What Was Built

A full-stack SaaS MVP for retainer burn tracking. The app is live at **http://localhost:5173/**.

---

## Pages

| Route | Status |
|---|---|
| `/` | Landing page ✅ |
| `/app` | Dashboard ✅ |
| `/app/clients/:id` | Client detail ✅ |
| `/app/new` | Add client ✅ |
| `/app/log` | Log time ✅ |
| `/app/settings` | Settings ✅ |

---

## Screenshots

### Landing Page
![Landing page hero](file:///C:/Users/junior%20douontio/.gemini/antigravity/brain/9b0b25f6-d929-458c-b06c-81e7b9b61dc1/landing_page_1779183366327.png)

### Dashboard
![Dashboard with 4 client burn cards](file:///C:/Users/junior%20douontio/.gemini/antigravity/brain/9b0b25f6-d929-458c-b06c-81e7b9b61dc1/dashboard_page_1779183401712.png)

### Client Detail
![Blueprint Studio detail with 6-month chart](file:///C:/Users/junior%20douontio/.gemini/antigravity/brain/9b0b25f6-d929-458c-b06c-81e7b9b61dc1/client_detail_page_1779183469645.png)

---

## Key Features Delivered

- **Animated burn bars** — green → amber at 70% → red at 90% with pulse animation when critical
- **4 pre-loaded sample clients** (Apex Media, Nova Ecommerce, Blueprint Studio, Drift & Co) spanning all burn states
- **Dashboard summary cards** — total retainer value ($32k), hours logged, danger-zone count, over-serviced $value
- **Month navigation** — prev/next month buttons
- **Client detail** — 6-month history line chart (Recharts), alert threshold toggles, time entries table with delete
- **Quick-log time** — 9 quick-hour buttons (15m → 8h), live burn preview showing before/after impact
- **Add client** — form with 3 presets, rate auto-calculation, per-client alert config
- **PDF scope summary** — jsPDF-generated report with burn bar visual, stats, time entries table
- **Settings** — alert preferences, Slack webhook, agency name, integration stubs (Toggl/Harvest/Clockify)
- **localStorage persistence** — all data survives page refresh, sample data auto-seeded on first load
- **Danger zone** — reset to sample data or clear all

## Tech

- Vite + React (no framework overhead)
- Recharts for burn history charts
- jsPDF for scope summary PDF generation
- Lucide React icons
- Vanilla CSS with design token system (no Tailwind)
- react-router-dom v6 for routing

## Build

```
✓ built in 3.19s — 0 errors, 0 warnings
```
