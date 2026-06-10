<div align="center">

<!-- Animated Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=200&section=header&text=TFL%20Status&fontSize=80&fontColor=fff&animation=twinkling&fontAlignY=35&desc=London%20Transport%20%E2%80%94%20Live%20Status%20Checker&descAlignY=60&descSize=20" width="100%"/>

<br/>

[![Live](https://img.shields.io/badge/STATUS-LIVE-00C851?style=for-the-badge&logo=statuspage&logoColor=white&labelColor=0D0D0D)](https://github.com/isamkhan1809/tfl-status)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white&labelColor=0D0D0D)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0D0D0D)](https://typescriptlang.org)
[![TFL API](https://img.shields.io/badge/TFL-Open%20API-6C47FF?style=for-the-badge&logo=train&logoColor=white&labelColor=0D0D0D)](https://api.tfl.gov.uk)

<br/>

<!-- Animated Typing SVG -->
<a href="https://github.com/isamkhan1809/tfl-status">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=22&pause=1000&color=6C47FF&center=true&vCenter=true&width=600&lines=Real-time+London+Transport+Status;Tube+%E2%80%A2+Overground+%E2%80%A2+National+Rail;Ask+in+plain+English.+Get+live+answers.;Built+with+Next.js+%2B+TFL+Open+API" alt="Typing SVG" />
</a>

</div>

---

<br/>

<div align="center">

```
  ╔══════════════════════════════════════════════════════════════╗
  ║                                                              ║
  ║    Every day, 5 million journeys cross London's network.     ║
  ║    Every delay matters. Every disruption ripples outward.    ║
  ║                                                              ║
  ║         Now you can check it all — in one message.           ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

</div>

<br/>

## `>_ The Story`

> *Deep beneath the city, trains thread through Victorian tunnels at 60mph. Above ground, the Overground weaves through 34 boroughs. Across the region, National Rail carries commuters from coast to capital.*
>
> *TFL Status is a chatbot that speaks to all of it — in real time.*

Type a question. Get an answer. It's that simple.

<br/>

## `>_ What It Does`

<table>
<tr>
<td width="50%">

**Ask anything natural:**
```
"Show me all tube lines"
"Is the Jubilee line running?"
"Any overground disruptions?"
"National rail status"
"Elizabeth line"
```

</td>
<td width="50%">

**Get live answers:**
```
✅ Jubilee — Good Service
🟡 South Western Railway — Special Service
✅ Elizabeth Line — Good Service
🔴 Central — Severe Delays
✅ Overground (all 6 lines) — Good Service
```

</td>
</tr>
</table>

<br/>

## `>_ The Lines`

<div align="center">

| Mode | Lines Covered |
|------|--------------|
| 🚇 **Tube** | Bakerloo · Central · Circle · District · H&C · Jubilee · Metropolitan · Northern · Piccadilly · Victoria · Waterloo & City |
| ⚡ **Elizabeth Line** | Crossrail end-to-end |
| 🚊 **Overground** | Liberty · Lioness · Mildmay · Suffragette · Weaver · Windrush |
| 🚆 **National Rail** | Thameslink · Southern · South Western · Southeastern · Great Northern · C2C · Chiltern · GWR · Greater Anglia · West Midlands · and more |

</div>

<br/>

## `>_ Architecture`

```
┌─────────────────────────────────────────────────────────────┐
│                     TFL STATUS APP                          │
│                                                             │
│  ┌──────────┐     ┌─────────────┐     ┌─────────────────┐   │
│  │          │     │             │     │                 │   │
│  │ Sidebar  │────▶│  Chat UI    │────▶│  /api/chat      │   │
│  │ Filters  │     │ (Next.js)   │     │  Route Handler  │   │
│  │          │     │             │     │                 │   │
│  └──────────┘     └─────────────┘     └────────┬────────┘   │
│                                                │            │
│                                    ┌───────────▼─────────┐  │
│                                    │  messageParser.ts   │  │
│                                    │  Intent Detection   │  │
│                                    └───────────┬─────────┘  │
│                                                │            │
│                                    ┌───────────▼─────────┐  │
│                                    │     tfl.ts          │  │
│                                    │  TFL Open API       │  │
│                                    │  (60s cache)        │  │
│                                    └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

<br/>

## `>_ Tech Stack`

<div align="center">

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS |
| **Data** | TFL Open API (no key required) |
| **Caching** | Next.js `revalidate: 60` |
| **Deployment** | Vercel-ready |

</div>

<br/>

## `>_ Design System`

```css
/* The Palette */
--background:     #0D0D0D   /* Midnight black   */
--panel:          #1A1A2E   /* Deep navy        */
--accent:         #6C47FF   /* Electric purple  */
--accent-light:   #9B79FF   /* Soft violet      */
--good:           #00C851   /* Service green    */
--warning:        #FFB300   /* Amber alert      */
--critical:       #FF4444   /* Disruption red   */
```

<br/>

## `>_ Get Running`

```bash
# Clone
git clone https://github.com/isamkhan1809/tfl-status.git
cd tfl-status

# Install
npm install

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — no API keys, no setup, no friction.

<br/>

## `>_ Project Structure`

```
tfl-status/
├── app/
│   ├── api/chat/route.ts      # Chat intent → TFL API → response
│   ├── page.tsx               # Entry point
│   └── layout.tsx             # Root layout + metadata
├── components/
│   ├── ChatInterface.tsx      # Full chat state & scroll management
│   ├── MessageBubble.tsx      # User / assistant message rendering
│   ├── LineStatusCard.tsx     # Per-line card with TFL colour stripe
│   ├── StatusBadge.tsx        # Severity-coded Good/Delay/Suspended badge
│   ├── Sidebar.tsx            # Quick filters + recent history
│   └── Header.tsx             # Branding + live indicator
├── lib/
│   ├── tfl.ts                 # TFL API fetch wrapper
│   ├── lineConfig.ts          # Official line colours + aliases
│   └── messageParser.ts       # NLP-lite intent detection
└── types/
    └── index.ts               # LineStatus, ChatMessage, ChatResponse
```

<br/>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=120&section=footer&animation=twinkling" width="100%"/>

<br/>

*Built for London. Powered by the TFL Open API.*
*Real data. Real time. No fluff.*

<br/>

[![GitHub](https://img.shields.io/badge/github-isamkhan1809-6C47FF?style=for-the-badge&logo=github&logoColor=white&labelColor=0D0D0D)](https://github.com/isamkhan1809)

</div>
