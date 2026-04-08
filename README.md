# 🗓️ Interactive Wall Calendar

> **TakeUforward SWE Summer Intern — Frontend Task Submission**  
> Built by **Dhruv Goyal**

A skeuomorphic, interactive wall calendar component with date range selection, integrated notes, and seasonal themes. Built with **Next.js 16** & **React 19** — no external UI libraries.

## 🚀 Run Locally

```bash
git clone https://github.com/DhruvGoyal404/interactive-wall-calendar.git
cd interactive-wall-calendar
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## ✨ Features

- **Wall Calendar Aesthetic** — Spiral binding, paper textures, geometric accent overlays
- **Day Range Selector** — Click start → click end, with distinct visual states for start, end, and in-range dates
- **Integrated Notes** — Monthly notes + pin notes to date ranges (persisted via `localStorage`)
- **Fully Responsive** — Desktop (side-by-side) → Mobile (stacked with collapsible notes)
- **Page Flip Animation** — 3D CSS perspective transform on month change
- **Season-Aware Themes** — Colors, hero images & particles shift per season (❄️🌸☀️🍂)
- **Indian Holiday Markers** — 2025–2027 national holidays with tooltips
- **Dark/Light Mode** — Animated toggle switch
- **12 AI-Generated Hero Images** — Unique landscape per month
- **Mini Calendar** — Prev/next month previews in sidebar

## 🛠️ Tech

| Stack | Why |
|---|---|
| Next.js 16 (App Router) | SSR, file-based routing |
| CSS Modules + Custom Properties | Full control over skeuomorphic design, theme tokens |
| Custom React Hooks | Clean separation — `useCalendar`, `useDateRange`, `useNotes`, `useTheme` |
| localStorage | Client-side persistence (no backend) |

## 📁 Structure

```
src/
├── app/           — Layout, page, globals, favicon
├── components/    — WallCalendar (7 components), WeatherMood
├── hooks/         — useCalendar, useDateRange, useNotes, useTheme
└── utils/         — dateUtils, holidays, seasonThemes
```
