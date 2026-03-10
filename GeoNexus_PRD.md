# GEONEXUS
## Macro Intelligence Platform
### Product Requirements Document · FinTech Innovator's Hackathon 2026

| Field | Detail |
|---|---|
| Product Name | GeoNexus |
| Product Type | Responsive Web Application (FinTech Dashboard) |
| Owner | Tania |
| Status | Seeding Round Draft |
| Last Updated | March 2026 |
| Submission Deadline | 11 March 2026, 9:00 AM |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement & Opportunity](#2-problem-statement--opportunity)
3. [User Requirements & Stories](#3-user-requirements--stories)
4. [Functional Requirements](#4-functional-requirements)
5. [Technical Requirements](#5-technical-requirements)
6. [Design Requirements](#6-design-requirements-enterprise-cyber-noir)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [Success Metrics & Hackathon Alignment](#8-success-metrics--hackathon-alignment)
9. [Implementation Plan](#9-implementation-plan)
10. [Risk Assessment & Mitigation](#10-risk-assessment--mitigation)
11. [Feature Specification: Contextual News Bar & Story Panel](#feature-specification-contextual-news-bar--story-panel)
12. [Recommended Additional Features](#recommended-additional-features)
13. [Problem Statement Gap Analysis & Targeted Fixes](#problem-statement-gap-analysis--targeted-fixes)
14. [UI Review: Story Card & Tooltip Refinements](#ui-review-story-card--tooltip-refinements)
15. [Implementation Guide](#implementation-guide)
16. [Appendix: Quality Checklist](#appendix-quality-checklist)

---

## 1. Executive Summary

### Product Vision

**Vision:** A sophisticated 2D visual intelligence platform that maps the Chain of Impact between global macro events and regional investment outcomes — transforming information overload into actionable foresight for asset managers.

**Target Users:** Institutional Asset Managers, Portfolio Strategists, and Financial Risk Analysts

**Key Differentiator:** Replaces cluttered, data-dump terminals with a Sophisticated-Simple 2D heatmap that visualizes narrative flows, predictive risk implications, and supply-chain winner/loser dynamics in a single view

**Design Theme:** Enterprise Cyber-Noir — high-contrast dark mode, glassmorphism overlays, neon accent arcs

### Strategic Alignment

- Addresses the 2026 splintering global order where regional decoupling creates alpha opportunities
- Closes the design gap: most existing terminals (Bloomberg, Reuters) overwhelm users with 50+ toggles and disconnected tabs
- Aligns with mentor guidance: focus on core analysis algorithms and smooth UX over extensive database management
- Supports all five hackathon judging criteria: Innovation, Technology, UX, Feasibility, Market Potential

### Resource Requirements

| Item | Detail |
|---|---|
| Development Effort | 48-hour high-intensity prototype sprint |
| Timeline | Seeding round — 11 March 2026, 9:00 AM |
| Team | 1 Full-Stack Developer (Tania) |
| Budget | $0 — OpenAI free tier, Bolt.new / Replit AI, GitHub |
| Key Tools | React.js, React Leaflet / D3.js, Framer Motion, Figma, OpenAI API (GPT-4o) |

---

## 2. Problem Statement & Opportunity

### Problem Definition

Asset managers operate in a high-frequency information environment where macroeconomic releases, central bank commentary, geopolitical developments, and regulatory announcements arrive simultaneously across dozens of fragmented platforms. Current monitoring is largely manual and dependent on keyword alerts and individual interpretation.

| Pain Point | Impact | Evidence |
|---|---|---|
| Information fragmentation | Critical indicators are missed | News, research, and internal comms live in silos |
| Manual monitoring | Slow reaction time | No automated cross-regional linkage |
| No predictive context | Reactive, not proactive decisions | Tools report what happened, not what comes next |
| Cluttered UI (Bloomberg/Reuters) | Cognitive overload for analysts | 50+ toggles, disconnected tabs, 'Windows 95' aesthetic |
| No linked-event logic | Blind spots in supply-chain risks | Alerts only fire on direct company mentions |

### Opportunity Analysis

- 2026 global economy is defined by fragmentation — regional decoupling, competing trade blocs, AI-driven supply chain shifts
- K-shaped expansion creates divergent outcomes across regions; tools that visualize this divergence have outsized value
- Semiconductor sector faces strategic paradox: AI-driven record demand vs. energy grid and supply chain concentration risks
- Rise of Agentic AI in finance increases demand for automated contextualization that bridges raw data and portfolio decisions

> **Competitive Gap:** Most macro trackers show WHAT happened. GeoNexus shows HOW event A in region X causes outcome B in region Y — and delivers that insight before it hits mainstream news.

---

## 3. User Requirements & Stories

### Primary User Personas

| Persona | Role | Goal | Pain Point |
|---|---|---|---|
| The Macro Strategist | Portfolio Manager / Asset Manager | Identify regional winners & losers to rebalance global exposure | Cannot see cross-regional ripple effects in current tools |
| The Sector Analyst | Semiconductor / IT Specialist | Monitor how macro-shocks impact specific industry indicators (e.g. wafer lead times, energy grid) | Industry data is buried in generic macro noise |
| The Risk Manager | Risk & Compliance Analyst | Receive proactive alerts for linked upstream events before they become critical | Alert systems only fire on direct company mentions |

### User Journey: Current vs. Future State

| Step | Current State (Pain) | Future State (GeoNexus) |
|---|---|---|
| 1. Morning brief | Manually scan 5+ news sources | Open GeoNexus — heatmap shows global pulse at a glance |
| 2. Identify risk region | Keyword search across platforms | Click a cyan-pulsing alert node on the map |
| 3. Understand linkage | Read multiple articles; draw connections manually | View Impact Arc tooltip: 'Key Event → Reason → Predicted Outcome' |
| 4. Sector deep-dive | Switch to separate terminal tab for sector data | Toggle Semiconductor filter; side panel slides out with indicators |
| 5. Historical context | Search archived news manually | Drag Time Slider to see how theme evolved over 12 months |
| 6. Stay updated away from desk | Set keyword email alerts; miss linked events | Receive Telegram/WhatsApp alert for linked upstream events |

### Core User Stories

#### Epic 1: Visual Impact Mapping

As an asset manager, I want to see a visual Impact Arc between a US tariff announcement and its predicted impact on ASEAN manufacturing so that I can hedge exposure before the effect reaches market consensus.

**Acceptance Criteria:**
- Map shows a pulsing cyan alert node on the US when a tariff event is detected
- An animated Bezier arc connects the US node to affected ASEAN countries
- Hovering over the arc shows: Key Event, Thematic Reason, Impact Direction, Source link
- Arc weight reflects severity; color distinguishes sector (cyan = tech, amber = risk)

#### Epic 2: Sector-Filtered Drill-Down

As a semiconductor analyst, I want to filter the world map to show only semiconductor-related events and their supply chain linkages so that I can assess wafer availability risk across regions.

**Acceptance Criteria:**
- Sector filter sidebar has toggles: Semiconductors, IT, Energy, Finance, Macro
- Activating 'Semiconductors' dims unrelated arcs and highlights relevant country shading
- Clicking a highlighted country opens a Level-3 Indicator Dashboard (glass side panel)
- Dashboard shows: sector volatility, supply chain lead times, energy availability, AI-summarized news cluster

#### Epic 3: Temporal Evolution Tracking

As a risk manager, I want to scrub through the last 12 months of thematic intensity so that I can identify cyclical patterns and anticipate future hot zones.

**Acceptance Criteria:**
- Time Slider docked at bottom of canvas; drags across 12-month window
- Country fill colors interpolate smoothly (60fps) between heatmap intensity levels
- Alert nodes appear/disappear as historical events enter and exit the timeline
- Milestone pips on the slider indicate when major events occurred in selected region

#### Epic 4: Intelligent Linked-Event Watchlist

As a risk analyst, I want to subscribe to a theme (e.g. NVIDIA supply chain) and receive a Telegram alert when an upstream linked event occurs — even if it doesn't mention NVIDIA directly.

**Acceptance Criteria:**
- Watchlist allows subscription by theme, sector, or specific region — not just company ticker
- Linked-event logic: alert fires on upstream triggers (e.g. Taiwan energy grid issue → chip supply risk)
- Alert message includes: Event Title, Reason, Risk Implication, Source link
- Delivered via Telegram Bot and WhatsApp (Twilio)

---

## 4. Functional Requirements

### 4.1 MoSCoW Feature Prioritization

| Priority | Feature | Description |
|---|---|---|
| MUST | 2D Blue Heatmap Canvas | Interactive world map with 10-level blue-scale intensity shading for regional macro activity |
| MUST | Alert Nodes | Distinct cyan pulsing markers for specific high-impact events (separate from background heatmap) |
| MUST | Impact Arcs (Relationship Flow) | Animated Bezier curves connecting origin events to impacted regions with hover narrative tooltips |
| MUST | Sector Filter / Relationship Lens | Sidebar toggles to isolate Semiconductors, IT, Energy, Finance; filters arcs and heatmap intensity |
| MUST | Predictive Risk Nodes | AI-generated 'Then-That' cards for major event clusters (e.g. Inflation↑ → Fed hike → Volatility↑) |
| SHOULD | Time Slider (Temporal Scrubbing) | Bottom-docked bar for scrubbing through 12 months of historical heatmap evolution |
| SHOULD | Intelligent Watchlist + Alerts | Linked-event alert delivery via Telegram Bot and WhatsApp |
| COULD | Zoom/Pan (Semantic Zoom) | Progressive detail reveal on zoom: global cloud → country → city-level hub |
| COULD | Indicator Dashboard (Level-3 Drawer) | Glassmorphic side panel with sector-specific financial metrics (volatility, lead times, energy) |
| WON'T (MVP) | User Authentication / Accounts | Not required per mentor guidance — focus on core analysis algorithms |
| WON'T (MVP) | Persistent Database | Session-state only for MVP; no complex CRUD infrastructure needed |

### 4.2 Feature Detail: 2D Heatmap Canvas

The primary interface. A flat Equirectangular 2D SVG world map where country fills are dynamically colored based on a calculated Thematic Intensity Score derived from news volume and significance.

| Attribute | Specification |
|---|---|
| Map Projection | Equirectangular / Mercator — 2D flat (NOT 3D) for zero-obscurity |
| Country Borders | 0.5px stroke, color `#FFFFFF10` (subtle white) |
| Fill — Level 0 | `#0B0E14` — Deep Night Navy (no data / baseline) |
| Fill — Level 2 | `#0D2137` — Faint Blue (low background activity) |
| Fill — Level 4 | `#102A43` — Emerging Navy |
| Fill — Level 6 | `#243B53` — Steel Blue (moderate events) |
| Fill — Level 8 | `#0077FF` — Primary Action Blue (high activity) |
| Fill — Level 10 | `#00F2FF` — Electric Cyan (critical / alert state) |
| Zoom | Scroll-to-zoom + pinch-to-zoom; min = full world, max = country cluster |
| Pan | Click-drag on canvas background |
| Click action | Triggers Level-3 Indicator Dashboard side panel for that region |
| Hover action | Shows mini-tooltip with region name and current intensity score |

### 4.3 Feature Detail: Alert Nodes

Distinct visual markers overlaid on the heatmap for specific, named macro events. Entirely separate from background heatmap shading — they represent a discrete occurrence, not ambient intensity.

| Attribute | Specification |
|---|---|
| Marker shape | 12px circle, Electric Cyan (`#00F2FF`), 1px white border |
| Animation — Default | Static dot with subtle inner glow (8px, 20% opacity) |
| Animation — Critical Alert | 3-ring concentric ripple: Ring 1 = 12px 100%, Ring 2 = 24px 30%, Ring 3 = 40px 10%; looping |
| Hover card content | Event Title (bold cyan), Short description, Primary predicted outcome, 'View Source' CTA button |
| Card style | Glassmorphism: 20px blur, `#121212` at 70% opacity, 4px corner radius, 1px `#00F2FF10` border |
| Z-index | Layer above heatmap fill, below UI controls |
| Source anchor | Every node must link to a verifiable source article |

### 4.4 Feature Detail: Impact Arcs (Flow Lines)

Animated Bezier curves connecting origin event nodes to their impacted destination regions. Hidden by default; revealed when a relationship filter is active or a node is clicked. This is GeoNexus's core differentiating visual.

| Attribute | Specification |
|---|---|
| Path type | SVG Bezier curve (quadratic or cubic depending on distance) |
| Default weight | 2px stroke |
| Weight scaling | Heavier arc = higher impact severity (scale: 1–5px) |
| Color — Tech/Semi-con | Linear gradient: `#00F2FF` (origin) → `#0077FF` (destination) |
| Color — Risk/Volatility | Linear gradient: `#FFB300` (origin) → `#FF6F00` (destination) |
| Color — Direct impact | `#FF4B4B` (Ruby Red) for 'Loser' regions |
| Animation | SVG dash-offset animation — line appears to 'flow' from origin to destination |
| Hover hit-box | 8px padding around arc path to aid cursor targeting |
| Hover card — Key Event | Bold cyan header e.g. 'KEY EVENT: TRUMP TARIFFS' |
| Hover card — Reason | Sub-header: 'IMPACT ROUTE: Supply Chain Redirection' |
| Hover card — Body | Explanation: 'Proposed tariff on tech imports likely to pivot assembly from X to Y' |
| Hover card — CTA | 'View Source Article →' button |
| Fade timing | Fade-in 150ms on hover; instant dismissal on cursor exit |
| Visibility default | Hidden; revealed only when relationship filter is active |

---

## 5. Technical Requirements

### 5.1 Architecture Overview

> **Mentor Guidance Applied:** Per hackathon mentor feedback: focus on core analysis algorithms and smooth UX. Do NOT build extensive database management, user auth, or CRUD backends. Use session-state for MVP data management.

| Layer | Technology | Purpose |
|---|---|---|
| Frontend SPA | React.js + Tailwind CSS | Component-based UI, responsive layout, state management |
| Map Engine | React Leaflet or D3.js (SVG) | 2D vector map rendering, pan/zoom, overlay management |
| Animations | Framer Motion | Heatmap interpolation, arc dash-offset, alert node ripple |
| AI / NLP Engine | OpenAI API (GPT-4o) | News clustering, risk path generation, linked-event logic |
| Data State | React Context / useState | Session-state for current map data (no persistent DB for MVP) |
| Alerting (Should) | Telegram Bot API + Twilio (WhatsApp) | Linked-event push notifications |
| Source Control | GitHub (public repo) | Required by hackathon |
| Design & Prototyping | Figma + Locofy or Anima | UI/UX mockup and Figma-to-React conversion |

### 5.2 Data Model

Each news event in the system must carry the following schema to enable relationship mapping and arc rendering:

| Field | Type | Description |
|---|---|---|
| event_id | string | Unique identifier for the macro event |
| title | string | Short human-readable event title (e.g. 'Trump Tariff Announcement') |
| headline_short | string (80 chars max) | Truncated version for the ticker bar display |
| origin_region | string (ISO country code) | Country or region where the event originates |
| target_regions | string[] | One or more impacted destination regions |
| sector_tags | string[] | e.g. `['semiconductors', 'trade', 'energy']` |
| asset_class | string | One of: 'Equities', 'Fixed Income', 'Commodities', 'FX', 'Rates', 'Credit' |
| intensity_score | number (0–10) | Drives heatmap shading level for origin_region |
| arc_weight | number (1–5) | Visual weight of the Impact Arc (proportional to impact severity) |
| predicted_outcome | string | AI-generated 'Then-That' narrative |
| consequence_chain | array | `[{ label, direction: up\|down\|neutral, type: origin\|intermediate\|outcome }]` |
| reason | string | Short AI-generated explanation of the linkage |
| source_url | string | Link to original article for source verification |
| source_favicon_url | string (URL) | Favicon of the source publication for story card branding |
| source_count | integer | Number of source articles informing the prediction |
| confidence_tier | string enum | 'Low Confidence' / 'Moderate' / 'Strong Consensus' / 'High Consensus' |
| timestamp | ISO 8601 datetime | Used by Time Slider for temporal scrubbing |
| contribution_weight | number (0.0–1.0) | This event's proportional contribution to the region's intensity_score |
| story_summary | string (2 sentences) | AI-generated plain-English summary of the article for the story card |
| impacted_countries | array | `[{ country_code, impact_type, magnitude, rationale }]` |
| sector_predictions | array | `[{ sector, direction, confidence, key_driver, affected_assets[] }]` |
| velocity_delta | number | Rate-of-change delta for intensity_score over a configurable window |
| cluster_id | string | Groups related events into a single consolidated node |
| article_count | integer | Number of articles in this cluster |

### 5.3 API Requirements

**OpenAI API Integration (GPT-4o)** — Used for two core functions: (1) clustering raw news into structured event objects, and (2) generating predictive 'Then-That' risk narratives.

- Input: Raw article title, body snippet, region metadata
- Output: Structured JSON matching the event data model above
- Edge case handling: If origin/target regions are ambiguous, default to highest-probability mapping
- Latency target: AI-generated summaries must populate in under 3 seconds
- Caching: Cache common macro themes (e.g. 'Fed rate hike' patterns) client-side to reduce redundant API calls

**Backend Serverless Routes (Vercel):**

| Route | Method | Purpose |
|---|---|---|
| `/api/analyze-event` | POST | Two-step GPT prompt chain; returns structured event object |
| `/api/fetch-news` | GET | NewsAPI proxy + deduplication engine |
| `/api/send-alert` | POST | Telegram Bot API wrapper |

### 5.4 Performance Specifications

| Metric | Target | Notes |
|---|---|---|
| Map render on load | < 2 seconds | SVG path load for all countries |
| Heatmap color transition (time slider) | 60fps | Framer Motion interpolation |
| Arc filter activation | < 100ms | Client-side SVG show/hide, no server call |
| AI narrative generation | < 3 seconds | OpenAI API call with caching |
| Alert node hover card | < 150ms fade-in | CSS/Framer transition |
| Zoom/pan response | < 16ms (60fps) | React Leaflet native handling |
| Time slider scrub response | < 60ms per frame | Pre-computed intensity states |

---

## 6. Design Requirements (Enterprise Cyber-Noir)

### 6.1 Design Philosophy

Command Center Sophistication. The interface conveys authority and professional precision through high-contrast dark mode, minimal chrome, and neon accent flows. Information is hidden until needed — progressive disclosure prevents cognitive overload.

> **Design Gap This Solves:** Bloomberg-style terminals suffer from Dashboard Exhaustion: screens overflowing with flashing numbers and 50+ toggles. GeoNexus applies progressive disclosure — only 'Pulses' are visible at global zoom; Arcs and Dashboards reveal only on interaction.

### 6.2 Color System (Figma Tokens)

| Token Name | Hex Value | Usage |
|---|---|---|
| base-black | `#000000` | True canvas background |
| base-navy | `#0B0E14` | Country fill — Level 0 (no data) |
| heatmap-l2 | `#0D2137` | Country fill — Low activity |
| heatmap-l4 | `#102A43` | Country fill — Emerging activity |
| heatmap-l6 | `#243B53` | Country fill — Moderate activity |
| heatmap-l8 | `#0077FF` | Country fill — High activity / Primary Action Blue |
| heatmap-l10 | `#00F2FF` | Country fill — Alert state / Electric Cyan |
| accent-amber | `#FFB300` | Risk/volatility arcs, warning indicators |
| accent-ruby | `#FF4B4B` | Loser regions, negative impact arcs |
| accent-emerald | `#00C853` | Winner regions, positive inflow indicators |
| glass-surface | `#121212 @ 70%` | Glassmorphism card fill (blur: 20px) |
| glass-border | `#FFFFFF @ 6%` | 1px border on glass cards |
| text-primary | `#FFFFFF` | Primary labels, headers |
| text-secondary | `#8892A4` | Metadata, timestamps, source links |
| text-cyan | `#00F2FF` | Key event headers, active state labels |

### 6.3 Typography Scale

| Style | Font | Weight | Size | Usage |
|---|---|---|---|---|
| Display / Product Name | Inter | ExtraLight 200 | 72pt | GEONEXUS logo header |
| H1 / Section Title | Inter | SemiBold 600 | 36pt | Page section headers |
| H2 / Feature Title | Inter | Medium 500 | 26pt | Feature names, card titles |
| H3 / Sub-section | Inter | Regular 400 | 22pt | Panel sub-headers |
| Body / Narrative | Inter | Regular 400 | 14pt | Arc hover text, body copy |
| Metric / Alert Value | Inter | Bold 700 | 18pt | Intensity scores, risk indicators |
| Metadata / Source | Inter | Light 300 | 11pt | Timestamps, source URLs |
| Time Slider Clock | Inter (Tabular) | Regular 400 | 13pt | MUST use tabular numerals to prevent text-jump during scrubbing |

### 6.4 UI Component Specifications

#### Navigation Structure (Three-Layer Progressive Disclosure)

| Zoom Level | What is Visible | Trigger |
|---|---|---|
| Global (Zoom 1) | Blue heatmap intensity per country + alert node pulses only | Default / on load |
| Regional (Zoom 2) | Impact Arcs appear connecting nearby events + arc tooltips on hover | Sector filter activated OR alert node clicked |
| Local (Zoom 3) | Glassmorphic Indicator Dashboard slides in from right side | Country click at zoom 2+ |

#### Time Slider Component

| Attribute | Specification |
|---|---|
| Position | Bottom-docked, full canvas width, 60px height |
| Style | Glassmorphism: 20px blur, `#121212` 60% opacity, 1px `#FFFFFF10` border |
| Track | 4px height, `#FFFFFF20` color |
| Handle | 16px circle, `#00F2FF`, slight glow (8px, 30% opacity) |
| Milestone pips | Small 4px dots on track when major alert events occurred in the selected region |
| Label | MM/YYYY displayed next to handle; Inter Tabular numerals |
| Interaction | Drag to scrub; map heatmap interpolates via Framer Motion Smart Animate (300ms Ease-In-Out) |

#### Sector Filter Sidebar

| Attribute | Specification |
|---|---|
| Position | Floating vertical rail, left side, 56px wide |
| Style | Glassmorphism: 20px blur, dark surface, 1px subtle border |
| Icons | 24px icon per sector: Chip (Semi-con), Lightning (Energy), Globe (Macro), Chart (Finance), Code (IT) |
| Default state | Icon at 40% opacity — inactive |
| Active state | Icon at 100% opacity + outer Cyan glow (10px, `#00F2FF`, 50% opacity) |
| Behavior on activation | Map dims non-relevant countries; sector-specific Impact Arcs illuminate |

#### Indicator Dashboard (Level-3 Drawer)

| Attribute | Specification |
|---|---|
| Trigger | Click on a highlighted country in Zoom 2+ |
| Animation | Slide in from right; 300ms cubic-bezier(0.16, 1, 0.3, 1) |
| Width | 380px, full viewport height |
| Style | Glassmorphism: 24px blur, `#0D1117` 85% opacity, 1px `#FFFFFF08` left border |
| Contents | Region name + flag, sector filter context, top 3 AI-summarized news cards, financial metric micro-cards, source links |
| Metric micro-cards | Small 120px × 60px cards showing: indicator name, value, mini sparkline, delta arrow |
| Dismiss | Click outside panel or press Escape |

---

## 7. Non-Functional Requirements

| Category | Requirement | Target |
|---|---|---|
| Security | No hardcoded API keys in public GitHub repo | Zero exposed secrets — use .env files excluded via .gitignore |
| Performance | Map initial load time | < 2 seconds on standard broadband |
| Performance | SVG animation frame rate | Sustained 60fps during pan, zoom, and time scrub |
| Reliability | AI node generation | Fallback to cached mock data if OpenAI API times out |
| Scalability | Data architecture | Event objects stored in session state; schema ready for future database migration |
| Accessibility | Colour contrast | All text elements minimum WCAG AA contrast ratio (4.5:1) |
| Compatibility | Browser support | Chrome 120+, Firefox 120+, Safari 17+ (desktop primary; tablet responsive) |
| Data integrity | Source anchoring | Every AI-generated prediction must reference a verifiable source URL |

---

## 8. Success Metrics & Hackathon Alignment

| Judging Criterion | Weight | GeoNexus Strategy | Target |
|---|---|---|---|
| Innovation | 20% | Chain of Impact arc logic; Linked-Event watchlist goes beyond direct company monitoring | Top score — unique visual narrative engine |
| Technology & Prototype | 20% | React + GPT-4o + React Leaflet fully functional; core algorithms (clustering, risk path) are the focus, not DB complexity | 100% core feature functionality in demo |
| User Experience | 20% | Enterprise Cyber-Noir design eliminates 'Dashboard Exhaustion'; progressive disclosure reduces cognitive load | Users identify a risk + source in < 10 seconds |
| Feasibility & Impact | 20% | Predictive logic grounded in real-world data; source-anchored AI outputs; institutional-grade design | Judges can envision real deployment |
| Market Potential | 20% | Addresses a growing gap in the $100T+ AUM institutional asset management market | Demonstrable commercial viability |

---

## 9. Implementation Plan

| Phase | Activities | Deliverable |
|---|---|---|
| Phase 1 — Discovery (Day 1, Morning) | Finalize event data schema; identify 3–5 sample macro events for demo (Trump Tariffs, Fed hike, Taiwan chip crisis); define sector filter categories | Seed data set; confirmed API approach |
| Phase 2 — Design (Day 1, Afternoon) | Figma mockups for: global heatmap canvas, alert node anatomy, arc hover card, sector filter sidebar, time slider, indicator dashboard; apply Enterprise Cyber-Noir token system | High-fidelity Figma prototype |
| Phase 3 — Development (Day 1 Evening – Day 2 Morning) | React app scaffold; SVG map integration; blue-scale fill logic; alert node component; arc rendering + dash-offset animation; hover narrative card; sector filter toggle; Framer Motion transitions | Core map + arcs functional |
| Phase 4 — AI Integration (Day 2, Morning) | OpenAI API prompt engineering for event clustering and risk path generation; integrate into arc narrative engine; add source URL linking; implement client-side caching | GPT-4o powered predictive nodes live |
| Phase 5 — Polish & Submission (Day 2, Afternoon) | Time slider integration; final Glassmorphism styling QA; GitHub repo cleanup (README, .env exclusion); 5-minute video pitch recording | GitHub repo + video pitch submitted by 11 Mar 9AM |

---

## 10. Risk Assessment & Mitigation

| Risk | Category | Probability | Impact | Mitigation Strategy |
|---|---|---|---|---|
| OpenAI API latency or quota limits | Technical | Medium | High | Implement client-side caching of common macro themes; prepare static mock data fallback for demo |
| SVG arc rendering performance at full world scale | Technical | Low | Medium | Limit simultaneous active arcs to 10–15; use requestAnimationFrame for dash-offset |
| Figma-to-code conversion quality | Technical | Medium | Medium | Hand-code critical components (arc hover card, glassmorphism panel) rather than relying on auto-conversion |
| Insufficient differentiation from existing tools | Business | Low | High | Emphasize Linked-Event logic and Chain of Impact narrative in pitch |
| 48-hour time constraint | Resource | High | High | Apply strict MoSCoW: ship heatmap + arcs + predictive nodes for MVP; watchlist alerts can be simulated in demo |
| Public GitHub exposes API key | Security | Medium | High | Store all keys in .env; add .env to .gitignore before first commit |

---

## Feature Specification: Contextual News Bar & Story Panel

> **Feature Overview:** When a user clicks into a country or region on the map, a scrollable bottom bar expands to surface the live news stories driving that region's heat intensity score — alongside structured predictive views showing expected outcomes by country impact and sector market.

### F1. Feature Description

The Contextual News Bar is a persistent, dockable panel that anchors to the bottom of the viewport. In its collapsed state it shows a scrolling world news ticker. When a user clicks a region, it expands into a full story panel organised into three tabs: Relevant Stories, Country Impact View, and Sector Market View. The panel provides the narrative evidence behind every heatmap intensity score and arc connection — answering the question 'why is this region hot?'

### F2. User Stories & Acceptance Criteria

#### Story F2.1 — News Ticker (Collapsed State)

As an asset manager passively monitoring the dashboard, I want to see a live scrolling world news bar at the bottom so that I stay aware of breaking macro events without leaving the map view.

**Acceptance Criteria:**
- Bar is always visible at bottom of viewport, 48px collapsed height
- Auto-scrolls a continuous horizontal ticker of headline snippets with region tag badges
- Each ticker item shows: region flag + ISO code, headline (truncated to 80 chars), timestamp
- Clicking any ticker item expands the panel and focuses that story
- Ticker pauses on hover to allow reading

#### Story F2.2 — Expanded Story Panel (Region Click)

As a portfolio analyst, I want to click a country on the map and see the specific news stories causing its high intensity score so that I can understand the root cause before making a hedging decision.

**Acceptance Criteria:**
- Clicking a country/region on the map expands the bottom bar to 40% viewport height
- Panel header shows: region name, current intensity score (0–10), score delta vs. yesterday
- Panel opens on the 'Relevant Stories' tab by default
- Stories are ranked by contribution to intensity score (highest-impact first)
- Each story card shows: source logo, headline, 2-sentence AI summary, impact score badge, timestamp, 'Read Full' CTA
- Minimum 3 stories shown; scrollable list supports up to 20
- Panel can be dismissed via close icon or by clicking the map again

#### Story F2.3 — Country Impact View Tab

**Acceptance Criteria:**
- 'Country Impact' tab shows a list of impacted countries, each with: country name + flag, impact type (Direct / Indirect / Correlated), predicted magnitude (High / Medium / Low), brief rationale
- Countries are sorted by predicted impact magnitude (High → Low)
- Each row is clickable — clicking jumps the map to that country and loads its own story panel
- Winner countries (positive impact) are tagged in Emerald; Loser countries in Ruby

#### Story F2.4 — Sector Market View Tab

**Acceptance Criteria:**
- 'Sector Market' tab shows a sector grid of cards: Semiconductors, IT, Energy, Finance, Consumer, Healthcare
- Each sector card shows: sector name + icon, predicted direction (↑ bullish / ↓ bearish / → neutral), confidence level (%), key driver phrase, affected assets (e.g. 'TSMC, ASML, Samsung')
- Cards are sorted by confidence level (most certain first)
- Cards highlighted in Amber if sector is in current active filter (sidebar)
- AI-generated confidence scores must be accompanied by source count (e.g. '4 sources')

### F3. Functional Requirements Detail

| Component | Behaviour | Specification |
|---|---|---|
| Collapsed Ticker Bar | Always-on world news scroll | 48px height; horizontal auto-scroll at 40px/sec; pauses on hover; gradient fade-out on left/right edges |
| Expand Trigger | Click on map country/region | Smooth expand animation: 200ms cubic-bezier(0.16, 1, 0.3, 1); map canvas compresses vertically |
| Panel Header | Region identity + score summary | Flag icon, region name (bold cyan), intensity badge, delta arrow, active filter context |
| Tab Navigation | 3 tabs: Stories / Country Impact / Sector Market | Pill-style tab switcher; active tab underlined with cyan; tab switch is instant |
| Story Card | News item with AI summary | Source favicon, headline (semibold), 2-sentence summary, impact score badge, relative timestamp, 'Read Full →' link |
| Story Ranking | Sort by intensity contribution | Each story has a `contribution_weight` field (0.0–1.0) summing to the region's total intensity score |
| Country Impact Row | Impacted country list | Flag + name, impact type chip, magnitude chip (colour coded), rationale text, clickable to jump map |
| Sector Market Card | Per-sector predicted outcome | Sector icon, direction indicator (↑↓→ with colour), confidence % bar, key driver text, affected tickers/assets list |
| Dismiss | Close panel | X icon top-right of panel; or click on map canvas outside region; collapses back to ticker bar |
| Resize Handle | User-adjustable panel height | Drag handle at top edge of expanded panel; min 25% / max 60% viewport height |

### F4. Data Model Additions

| New Field | Type | Description |
|---|---|---|
| contribution_weight | number (0.0–1.0) | This event's proportional contribution to the region's intensity_score |
| story_summary | string (2 sentences) | AI-generated plain-English summary of the article for the story card |
| source_favicon_url | string (URL) | Favicon of the source publication for story card branding |
| impacted_countries | array of objects | Each: `{ country_code, impact_type, magnitude, rationale }` |
| sector_predictions | array of objects | Each: `{ sector, direction, confidence, key_driver, affected_assets[] }` |
| headline_short | string (80 chars max) | Truncated version for the ticker bar display |

### F5. Design Specifications (Enterprise Cyber-Noir)

#### Collapsed Ticker Bar

| Attribute | Value |
|---|---|
| Height | 48px |
| Background | `#0B0E14` with 1px top border `#FFFFFF10` |
| Ticker text | Inter Regular 13px, `#8892A4` |
| Region badge | Pill: 2px border `#00F2FF20`, text `#00F2FF`, 11px Inter Medium |
| Headline text | Inter Regular 13px, `#C8D0DC` |
| Timestamp | Inter Light 11px, `#555566` |
| Scroll gradient fade | Linear gradient left: `#0B0E14` → transparent (40px); right: transparent → `#0B0E14` (40px) |
| Pause indicator | On hover: fade in 'PAUSED' label in top-right, 10px Inter Light `#555566` |

#### Expanded Panel

| Attribute | Value |
|---|---|
| Background | `#0D1117` at 96% opacity, 1px top border `#FFFFFF08` |
| Panel header bg | `#121820` |
| Intensity badge — Low (0–3) | `#1A3A2A` background, `#00C853` text |
| Intensity badge — Mid (4–6) | `#3A2A10` background, `#FFB300` text |
| Intensity badge — High (7–10) | `#3A1010` background, `#FF4B4B` text |
| Tab bar bg | `#0B0E14` |
| Active tab | Bottom border 2px `#00F2FF`, text `#00F2FF` |
| Inactive tab | text `#8892A4` |
| Resize handle | Centered 32px × 4px pill, `#FFFFFF20`, cursor: ns-resize |
| Story card bg | `#121820`, 4px border-radius, 1px border `#FFFFFF06` |
| Story card accent bar | 4px left border, colour = heatmap level colour for contribution_weight |
| Story card hover | bg shifts to `#1A2030`, border to `#FFFFFF12` |
| Sector card — Bullish | `#0D2A1A` bg, `#00C853` direction arrow |
| Sector card — Bearish | `#2A0D0D` bg, `#FF4B4B` direction arrow |
| Sector card — Neutral | `#1A1A2A` bg, `#8892A4` direction arrow |
| Confidence bar | 4px height, filled in direction colour, `#1E1E2E` bg |

### F6. Interaction Flow (UX Journey)

| Step | User Action | System Response |
|---|---|---|
| 1 | User lands on GeoNexus — global heatmap visible | Ticker bar shows live scrolling world headlines at bottom (collapsed, 48px) |
| 2 | User notices South Korea is Electric Cyan (Level 10) | Ticker shows a South Korea-tagged headline scrolling past |
| 3 | User clicks South Korea on the map | Panel expands (200ms animation); map canvas shrinks up; panel header shows 'South Korea · Intensity 9.2 ↑ +1.4' |
| 4 | Stories tab loads (default) | 3–5 story cards ranked by contribution — top card: 'Samsung Fab Halt Due to Power Outage' with 0.42 weight |
| 5 | User switches to 'Country Impact' tab | List shows: Japan (Indirect, High — wafer supply), US (Correlated, Medium — consumer electronics), Vietnam (Direct, High — assembly redirect) |
| 6 | User clicks Vietnam in Country Impact list | Map jumps to Vietnam; panel refreshes with Vietnam's stories and predictions |
| 7 | User switches to 'Sector Market' tab (back on South Korea) | Cards show: Semiconductors ↓ 87% confidence, Consumer Electronics ↓ 72% confidence, Energy → 45% confidence |
| 8 | User clicks 'Read Full →' on top story | Opens source article in new tab — source verification maintained |
| 9 | User clicks elsewhere on map canvas | Panel collapses back to 48px ticker; map returns to full height |

### F7. Technical Implementation Notes

> **Mentor Guidance:** This feature aligns with the core algorithms focus: the story ranking algorithm (contribution_weight) and sector prediction logic are the technical centrepiece — not a database. Use session-state to store the current region's panel data.

- Story ranking: compute `contribution_weight` client-side by normalising each event's `intensity_score` against the region's total score
- AI generation: single OpenAI call per region click — prompt requests `story_summary`, `impacted_countries` array, and `sector_predictions` array in one structured JSON response
- Caching: cache panel data per `region_code` for the session to avoid repeated API calls when user revisits the same region
- Map resize: use CSS flex-column layout on the root container; panel height change triggers map canvas to reflow via flex-grow
- Ticker data: poll a lightweight news aggregation endpoint every 60 seconds; store last 50 headlines in React state
- Accessibility: panel tabs must be keyboard-navigable (Tab/Enter); ticker must have a pause button for screen reader users

| Performance Metric | Target |
|---|---|
| Panel expand animation | 200ms — no jank |
| Story cards render after region click | < 500ms for cached regions; < 3s for fresh AI call |
| Tab switch (Stories → Country Impact → Sector Market) | < 100ms — data already loaded |
| Ticker scroll FPS | 60fps continuous |
| Map canvas reflow on panel expand/collapse | < 16ms |

---

## Recommended Additional Features

The following features are recommended enhancements beyond the MVP scope, organised by the hackathon judging criterion they most directly strengthen.

### Innovation (20%)

#### Sentiment Velocity Tracker
> **Priority: High** — novel, visually distinctive, directly differentiates from Bloomberg/Reuters

Display a rate-of-change delta indicator alongside each country's intensity score showing how quickly a region is heating up or cooling down (e.g. +2.3 in the last 6 hours). Asset managers care about acceleration, not just current state.

| Attribute | Specification |
|---|---|
| Display | Small delta badge next to intensity score: ↑+2.3 (cyan) or ↓-1.1 (amber) |
| Calculation | intensity_score delta over configurable window: 1h / 6h / 24h toggle |
| Map expression | Countries with high positive velocity get an additional outer pulse ring animation |
| Data field | Add `velocity_delta` and `velocity_window` to the event schema |
| Threshold alert | If `velocity_delta` > 3.0 in 6h, auto-promote to alert node tier |

#### Divergence Detector
> **Priority: Medium** — strong innovation score, requires correlation baseline data

Automatically surface anomaly cards when two historically correlated regions or sectors begin moving in opposite directions.

| Attribute | Specification |
|---|---|
| Detection logic | Compare current 7-day intensity correlation vs historical 90-day baseline; flag if delta > threshold |
| Visual | A dashed arc (not solid) connecting the two diverging regions, coloured amber |
| Alert card | Shows: Region A vs Region B, historical correlation score, current deviation, probable cause (AI-generated) |
| Filter | Visible under a 'Divergence' toggle in the sector filter sidebar |

#### Narrative Momentum Score
> **Priority: Medium** — analytically sophisticated, differentiates AI usage from surface-level summarisation

Score how coherent the narrative around a theme is becoming. If multiple articles converge on the same predicted outcome, the momentum score is high.

| Attribute | Specification |
|---|---|
| Score range | 0–100 consensus score computed from semantic similarity of `predicted_outcome` fields |
| Display | Shown in the story panel header: 'Consensus: 84 — Strong' or 'Consensus: 31 — Contested' |
| Tag system | Strong Consensus (>70) / Emerging Consensus (40–70) / Contested (<40) / Isolated (single source) |
| Implementation | Compute cosine similarity between GPT-4o embedding vectors of `predicted_outcome` strings client-side |

### Technology & Prototype (20%)

#### Structured Two-Step AI Prompt Chain
> **Priority: High** — low effort, directly improves AI output quality and demonstrates technical sophistication

| Step | Prompt Input | Expected Output |
|---|---|---|
| Step 1 — Extraction | Raw article headline + body snippet | JSON: `{ event_type, origin_region, affected_sectors[], key_figures[], magnitude }` |
| Step 2 — Reasoning | Step 1 output + regional heatmap context + active sector filter | JSON: `{ consequence_chain[], impacted_countries[], sector_predictions[], story_summary }` |
| Error handling | If Step 1 returns low-confidence extraction, flag event as 'Unverified' rather than generating predictions | — |

#### Client-side Semantic Search
> **Priority: Medium** — impressive technically, can be demonstrated with precomputed embeddings on seed data

| Attribute | Specification |
|---|---|
| UI | Search bar in top navigation, 400px wide, glassmorphism style |
| Matching | Cosine similarity between query embedding and precomputed `story_summary` embeddings |
| Map response | Matching countries highlight with a cyan outer ring; non-matching countries dim to 20% opacity |
| Implementation | Use OpenAI text-embedding-3-small; precompute at seed-data load time; store as Float32Array in React state |

#### Event Deduplication Engine
> **Priority: High** — essential for map cleanliness in demo, aligns with mentor's 'core algorithms' guidance

| Attribute | Specification |
|---|---|
| Clustering logic | Group events sharing same `origin_region` + at least 1 `sector_tag` + within 6-hour window |
| Consolidated node | Single alert node with a '+N articles' badge (e.g. '+12') |
| Intensity merge | Consolidated `intensity_score` = max of individual scores, not sum (prevents artificial inflation) |
| Data field | Add `cluster_id` and `article_count` to the event schema |

### User Experience (20%)

#### Briefing Export
> **Priority: HIGH** — highest UX impact per hour of build time; immediately demonstrates real-world workflow fit

| Attribute | Specification |
|---|---|
| Trigger | Floating 'Export Briefing' button in top-right navigation |
| Output format | PDF (preferred for demo) |
| Content | Title: 'GeoNexus Macro Briefing — [Date]'; Active filters context; Top 3 hot regions with stories + intensity scores; Sector market summary table; AI consequence chains; Source URLs |
| Style | Clean white background PDF — intentionally different from the dark UI, suitable for email forwarding |
| Implementation | Use jsPDF or html2canvas on a hidden print-layout DOM element |

#### Comparison Mode
> **Priority: Medium** — visually distinctive in demo, strong differentiator for relative value use cases

| Attribute | Specification |
|---|---|
| Trigger | Right-click a country → 'Pin for Comparison'; or a 'Compare' toggle in the panel header |
| Layout | Story panel splits into two equal columns, each with full Stories / Country Impact / Sector Market tabs |
| Map state | Both pinned countries highlighted with a white outer ring; Impact Arcs between the two regions highlighted |
| Max pins | 2 regions only |

#### Onboarding Tooltip Layer
> **Priority: HIGH** — judges interact with prototype cold; 5 tooltips could be the difference between 14/20 and 18/20 on UX

| Step | Target Element | Tooltip Copy |
|---|---|---|
| 1 of 5 | Any country on the map | Countries glow blue based on macro activity intensity. Brighter = more happening right now. |
| 2 of 5 | A cyan alert node | These pulsing nodes mark specific named events. Hover to see the key event and predicted consequence. |
| 3 of 5 | Sector filter sidebar | Filter by industry to reveal only relevant Impact Arcs. Try activating Semiconductors. |
| 4 of 5 | An impact arc | These arcs connect an origin event to every region it affects. Hover to see why. |
| 5 of 5 | Story panel tab bar | Click any country to open its story panel. Switch tabs to see Country Impact and Sector Market predictions. |

### Feasibility & Impact (20%)

#### Confidence & Source Count Transparency
> **Priority: HIGH** — low build effort, directly addresses institutional compliance concern

| Attribute | Specification |
|---|---|
| Display location | Below every consequence chain card and sector prediction card |
| Format | 'Based on 6 sources — Moderate Consensus' or 'Based on 1 source — Low Confidence' |
| Confidence tiers | 1 source = Low; 2–3 sources = Moderate; 4–7 = Strong; 8+ = High Consensus |
| Source list | Expandable 'View Sources' dropdown showing favicon + headline + URL for each contributing article |
| Data field | Add `source_count` and `confidence_tier` to `sector_predictions` and consequence chain objects |

#### Regulatory Flag Layer
> **Priority: Medium** — directly addresses the 'considers regulations' feasibility criterion

| Attribute | Specification |
|---|---|
| Toggle | Added to sector filter sidebar as 'Regulatory' with a gavel icon |
| Flag types | Sanctions (red shield), Capital Controls (amber lock), Export Restrictions (amber ban), Central Bank Intervention (cyan bank icon) |
| Display | Small 16px icon in top-right corner of affected country on the map |
| Data | Mock dataset of 8–10 real current regulatory situations (US chip export ban, Russia sanctions, etc.) |

#### Historical Accuracy Tracker
> **Priority: Low** — best shown as mock data; demonstrates model validation thinking

| Attribute | Specification |
|---|---|
| Display | Small badge at bottom of consequence chain card: '✓ 78% historically accurate for this scenario type' |
| Scenario matching | Match by consequence_chain type + sector_tag + origin_region_tier (G7 / EM / Frontier) |
| MVP approach | Hardcode accuracy rates for 5–6 scenario archetypes in seed data; label clearly as 'Based on backtested scenarios' |

### Market Potential (20%)

#### Intelligent Watchlist with Telegram/WhatsApp Alerts
> **Priority: HIGH** — most clearly demonstrates commercial stickiness

| Attribute | Specification |
|---|---|
| Subscription unit | Theme, sector, or region — not just a company ticker |
| Linked-event logic | Alert fires on upstream triggers even without direct company mention |
| Alert content | Event title, reason, risk implication, intensity score, direct link to GeoNexus story panel |
| Channels | Telegram Bot API (primary for demo); Twilio for WhatsApp (secondary) |
| Monetisation signal | Free tier = 3 watchlist items; Pro = unlimited + WhatsApp; Enterprise = team shared watchlists + API access |

#### Team / Workspace View
> **Priority: Medium** — shifts addressable market from individual to institutional

| Attribute | Specification |
|---|---|
| Workspace indicator | Small avatar stack on hot countries showing which team members are currently watching that region |
| Shared watchlists | Team members can see each other's active watchlist subscriptions in a sidebar panel |
| Story comments | Analysts can pin a short comment to any story card, visible to the team |
| MVP approach | Mock with 2–3 hardcoded user avatars; no real auth needed for prototype |

### Implementation Priority Summary

Gap-closing features (direct problem statement requirements) are listed first as they are non-negotiable for full criterion coverage:

| Priority | Feature | Est. Build Time | Primary Criterion Strengthened |
|---|---|---|---|
| G1 ⚠️ | Time Slider Visible State Changes | 2–3 hours | Challenge Req — topic evolution over time |
| G2 ⚠️ | Risk Implication Banner (arrow-chain format) | 1–2 hours | Challenge Bonus — explicit requirement in brief |
| G3 ⚠️ | Hot Themes Floating Panel | 2 hours | Challenge Req — hot/cool theme identification |
| G4 ⚠️ | Institutional Memory (On This Date + History) | 2 hours | Challenge Req — institutional memory |
| G5 ⚠️ | Asset Class Language in Arc Tooltips | 1 hour | Challenge Req — asset class connections |
| G6 ⚠️ | Source Navigation Prominence | 1–2 hours | Challenge Req — source article navigation |
| 7 | Onboarding Tooltip Layer | 1 hour | UX — prevents cold-start confusion for judges |
| 8 | Confidence & Source Count | 1–2 hours | Feasibility — institutional trust signal |
| 9 | Briefing Export (PDF) | 2–3 hours | UX + Market Potential — workflow fit proof |
| 10 | Two-Step AI Prompt Chain | 1–2 hours | Technology — shows prompt architecture sophistication |
| 11 | Event Deduplication Engine | 2 hours | Technology + UX — cleaner map, core algorithm focus |
| 12 | Telegram Watchlist Alert | 2–3 hours | Market Potential — commercial stickiness demo |
| 13 | Sentiment Velocity Tracker | 2 hours | Innovation — novel visual differentiator |
| 14 | Regulatory Flag Layer | 1–2 hours | Feasibility — direct criterion coverage |
| 15 | Client-side Semantic Search | 3–4 hours | Technology — vector search without backend |
| 16 | Comparison Mode | 3 hours | UX — visually distinctive demo moment |
| 17 | Divergence Detector | 3–4 hours | Innovation — requires correlation baseline |
| 18 | Narrative Momentum Score | 3–4 hours | Innovation — embedding similarity computation |
| 19 | Team / Workspace View | 2 hours (mock) | Market Potential — enterprise tier signal |
| 20 | Historical Accuracy Tracker | 1 hour (mock) | Feasibility — model validation thinking |

> **Recommended Minimum Set (Top 3 for Maximum ROI):** Onboarding Tooltip Layer + Confidence & Source Count + Briefing Export. These three features together cover all five judging criteria, require approximately 5–6 hours combined, and address the most common failure modes: judges who can't navigate the UI cold, AI outputs that feel untrustworthy, and a prototype that doesn't clearly connect to a real workflow.

---

## Problem Statement Gap Analysis & Targeted Fixes

Based on review of the current GeoNexus prototype against the challenge statement requirements, the following six features directly close the gaps between what is built and what judges will be looking for. These are not enhancements — they are direct mappings to stated requirements.

> **Context:** The challenge statement has six explicit requirements plus one bonus. Each feature below is tied to exactly one requirement. If a judge reads the brief and then uses the prototype, these are the moments where they either tick the box or don't.

### Gap 1: Time Slider Must Show Visible State Changes

| | |
|---|---|
| **Requirement** | Track how a particular topic evolves over time |
| **Current state** | Time slider is rendered and visible at the bottom of the map |
| **Gap** | If scrubbing the slider does not visibly change country intensity colours and arc connections, the slider reads as decorative — judges will not credit this requirement as fulfilled |
| **Risk** | **HIGH** — this is the first explicit requirement in the brief |

Required behaviour: when the user drags the time slider, country fill colours must interpolate between their historical intensity states, and arc connections must appear and disappear as their associated events enter and exit the selected time window.

**Demo strategy:**
- Prepare one hardcoded scenario where a country (e.g. Brazil) goes from Level 2 (dark navy) in January to Level 10 (Electric Cyan) in March — a dramatic visual change judges cannot miss
- During the video pitch, slowly drag the slider from January to March while narrating: 'Watch how Brazil heats up as the commodity story develops'

| Attribute | Specification |
|---|---|
| Slider interaction | On drag, recompute all country `intensity_score` values from the historical dataset for the selected timestamp |
| Colour transition | Framer Motion interpolation between intensity level hex values — 300ms ease-in-out per country |
| Arc visibility | Arcs with event timestamps outside the selected window are hidden (opacity 0); those within are shown (opacity 1) — transition 200ms |
| Milestone pips | Small 4px dots on the slider track at timestamps where intensity crossed Level 8 or above for any country |
| Minimum mock data | At least 3 countries with distinct intensity histories across the 12-month window |

### Gap 2: Hot Themes Panel — Explicit Theme Detection

| | |
|---|---|
| **Requirement** | Identify when a theme becomes 'hot' or 'cool' |
| **Current state** | Countries glow brighter when active — hotness is implied by colour intensity |
| **Gap** | The brief specifically asks for theme identification, not just country intensity. A judge will look for a named theme (e.g. 'Commodity Exports') being explicitly flagged — not just a bright country |
| **Risk** | **MEDIUM-HIGH** — without named theme detection, this requirement appears only partially met |

| Attribute | Specification |
|---|---|
| Position | Top-left panel, below the existing Region Filter and Sector Filter sidebar, or as a separate floating card |
| Title | 'TRENDING THEMES' in small caps, cyan, 11px Inter |
| Content | Top 3 themes ranked by `velocity_delta`: theme name, directional arrow (↑↓), delta value (+2.3 today), hot/cool badge |
| Hot badge | Pill: `#FF4B4B` background, 'HOT' text — triggered when `velocity_delta` > 2.0 in 6h |
| Cool badge | Pill: `#243B53` background, 'COOLING' text — triggered when `velocity_delta` < -1.0 in 6h |
| Theme names | Human-readable strings: e.g. 'Brazil Commodities', 'US Fed Policy', 'EU Energy Markets', 'APAC Semiconductor Supply' |
| Click behaviour | Clicking a theme activates the matching sector filter and recentres the map on the origin region |

### Gap 3: Asset Class Language in Arc Tooltips

| | |
|---|---|
| **Requirement** | Connect related developments across regions or asset classes |
| **Current state** | Impact arcs connect countries visually — Brazil to US, Brazil to South Africa etc. |
| **Gap** | The requirement says 'regions OR asset classes' — current arcs only express country-to-country geography. A judge will expect to see asset class terminology (equities, bonds, commodities, FX, rates) in the connection logic |
| **Risk** | **LOW-MEDIUM** — arcs satisfy the 'regions' half but miss the 'asset classes' half entirely |

This is primarily a data and copy change, not a code change.

| Attribute | Specification |
|---|---|
| New schema field | `asset_class: string` — one of: 'Equities', 'Fixed Income', 'Commodities', 'FX', 'Rates', 'Credit' |
| Arc tooltip update | Add a new line to the hover card: 'ASSET CLASS: Commodities' in small cyan text below the IMPACT ROUTE line |
| Arc colour extension | Gold for Commodities, Blue for Fixed Income, Green for Equities, Purple for FX |
| Example tooltips | 'Brazil iron ore surge → Australian mining equities ↑ (Asset Class: Equities)' |

### Gap 4: Institutional Memory — 'On This Date' Annotation

| | |
|---|---|
| **Requirement** | Maintain institutional memory of past discussions |
| **Current state** | Time slider allows historical navigation — this partially addresses the requirement |
| **Gap** | Institutional memory means being able to reference how similar situations were handled in the past — not just scrolling back in time. A judge expects a historical context annotation: 'last time this happened was X, and the outcome was Y' |
| **Risk** | **HIGH** — this requirement is listed distinctly from time tracking, meaning judges expect a separate memory feature beyond the slider |

| Attribute | Specification |
|---|---|
| On This Date annotation | When user scrubs to a past date, a small card appears above the time slider showing the top event at that moment: date, event title, region, and outcome |
| Annotation style | Glassmorphism card, 280px wide, positioned above the slider handle; fades in 150ms on scrub pause |
| Historical Context section | Bottom section of the story panel titled 'HISTORICAL CONTEXT'; shows 1–2 past events from the same region with thematic similarity |
| Example | 'May 2024 — Brazil commodity shock. Intensity peaked at 9.1. Resolved over 8 weeks following government export policy adjustment.' |
| Data | Mock 3–5 historical events per major demo region — plausible and specific enough to feel like institutional knowledge |

### Gap 5: Source Article Navigation — Make It Unmissable

| | |
|---|---|
| **Requirement** | Provide an intuitive dashboard to allow users to navigate and reference source articles |
| **Current state** | Story panel likely contains source links in story cards |
| **Gap** | This requirement is about navigability and intuitiveness. If a judge spends 30 seconds on the prototype and cannot immediately see how to get to a source article, the requirement is not met. The path from map → story → source must be visually obvious and frictionless |
| **Risk** | **MEDIUM** — feature may exist but be insufficiently signposted |

| Change | Specification |
|---|---|
| Click hint on load | On first load, the most active country shows a subtle pulsing 'Click to explore stories' label — disappears after first click or after 10 seconds |
| Source CTA prominence | In every story card, the 'Read Full Article →' button must be visually distinct — cyan text, underlined, looks clickable at a glance |
| Source count in panel header | The story panel header shows 'X sources driving this score' immediately below the intensity badge |
| Breadcrumb trail | When a user navigates from Country Impact tab into a linked country, a breadcrumb appears: '← Back to Brazil' |
| Keyboard shortcut hint | Small 'Press ESC to close' hint in the panel bottom-right corner |

### Gap 6: Risk Implication Banner — Bonus Criterion Made Visible

| | |
|---|---|
| **Requirement** | (Bonus) Propose risk implications of each macro theme — e.g. 'Higher-than-expected inflation print in US → likely Fed hike → rates volatility ↑' |
| **Current state** | Consequence chains are generated by GPT and likely shown in the story panel |
| **Gap** | The bonus criterion uses a very specific format — a chained arrow notation. If the consequence chain is buried inside a panel, judges may not see it at all. The risk implication needs to be surfaced on the main map view |
| **Risk** | **HIGH for bonus points** — this is explicitly called out with an example in the brief |

| Attribute | Specification |
|---|---|
| Position | Full-width banner docked directly below the top navigation bar — appears on country click or arc hover |
| Style | Background: `#0D1117`; left border: 4px solid `#FFB300` (amber); height: 44px; padding: 0 24px |
| Icon | ⚡ lightning bolt icon in amber, 16px, left-aligned |
| Text format | Exactly mirrors the brief's example: 'RISK SIGNAL: [Origin event] → [Intermediate consequence] → [Final outcome]' |
| Example content | '⚡ RISK SIGNAL: Brazil commodity surge → EM inflation pressure → LATAM rate hike risk ↑' |
| Dismiss | X icon right side; reappears on next country click |
| Multiple chains | If an event has multiple consequence paths, show a left/right arrow to cycle through them (e.g. '1 of 3 risk signals') |
| Fallback | If no AI consequence chain is available, show: 'Analysing risk implications...' with a subtle loading animation |

### Summary: Requirements Coverage After Fixes

| Challenge Requirement | Feature That Closes the Gap | Build Time |
|---|---|---|
| Track how a topic evolves over time | Time slider with visible state changes (intensity + arc interpolation) | 2–3 hours |
| Identify when a theme is hot or cool | Hot Themes floating panel with named themes and velocity badges | 2 hours |
| Connect developments across regions or asset classes | Asset class language in arc tooltips + `asset_class` schema field | 1 hour |
| Maintain institutional memory | 'On This Date' slider annotation + Historical Context section in story panel | 2 hours |
| Intuitive dashboard with source article navigation | Click hints, prominent source CTAs, source count in header, breadcrumb trail | 1–2 hours |
| (Bonus) Propose risk implications | Risk Implication Banner on map surface using exact arrow-chain format from brief | 1–2 hours |

> **Total estimated effort:** 9–12 hours to fully close all six gaps. Prioritise the time slider state changes and risk implication banner as the two highest-visibility gaps.

---

## UI Review: Story Card & Tooltip Refinements

Based on review of the current prototype (story card panel and arc hover tooltip), the following targeted improvements address specific gaps in analytical clarity, institutional credibility, and direct alignment with the challenge brief's bonus criterion format.

> **Prototype Review Context:** Story cards show: headline, source (Reuters), timestamp, Topic tags (Credit Spreads, Inflation, Trade Flows), Sector scores (IT 93, Energy 80), Region impact tags (Africa 80, Europe 50), and a Read Full link. Arc hover tooltip shows: event title, description paragraph, predicted outcome paragraph, and a View Source button.

### I1. Convert Predicted Outcome to Arrow-Chain Format
> **Priority: HIGH** — directly matches the bonus criterion format specified verbatim in the challenge brief

The current tooltip shows: 'Primary predicted outcome: Agri-commodity disinflation offsets part of food-import pressure.' This is good content but the wrong format. The challenge brief's bonus criterion uses a specific arrow-chain notation. The predicted outcome must use this exact format.

| Attribute | Specification |
|---|---|
| Current format | Prose paragraph: 'Primary predicted outcome: [sentence]' |
| Required format | Arrow-chain pills: [Origin] → [Intermediate step] → [Final outcome] |
| Example | 'Brazil Soy Surge → Agri-commodity prices ↓ → Food import pressure offset → EM inflation relief' |
| Visual treatment | Each step rendered as a pill; pills connected by → arrows in muted white (`#8892A4`) |
| Pill colours | Origin: cyan (`#00F2FF`) bg at 15% opacity; Intermediate: amber (`#FFB300`) bg at 15%; Final outcome: green (`#00C853`) or red (`#FF4B4B`) |
| Label removal | Remove the 'Primary predicted outcome:' label prefix — the format speaks for itself |
| Data field | Map to `consequence_chain[]` array; each element has `label`, `direction`, `type` fields |

### I2. Sector & Region Score Number — Add Context Legend
> **Priority: Medium** — removes ambiguity that makes scores look arbitrary to judges

Story cards show 'Sector: IT (93)' and 'Region: AFRICA (80)' but the number has no explained scale.

| Attribute | Specification |
|---|---|
| Tooltip on number hover | 'Impact score: 0–100. Higher = greater predicted effect on this sector/region' |
| Legend icon | Single (?) icon at the end of the first tag row — clicking opens a one-sentence explanation |
| Score colour coding | 0–40 muted grey, 41–70 amber, 71–100 cyan |

### I3. Contribution Weight Indicator on Story Card
> **Priority: Medium** — closes the analytical loop between the map heatmap score and the story panel

| Attribute | Specification |
|---|---|
| Visual — left accent bar | 4px vertical bar on the left edge of each story card, coloured to match the heatmap intensity level for that story's `contribution_weight` |
| Visual — percentage label | Small text below the source line: 'Driving 34% of Brazil's intensity score' in 11px Inter Light, colour `#8892A4` |
| Bar height | Bar fills proportionally to `contribution_weight` — a story with 0.40 weight fills 40% of the card height from the top |
| Threshold label | If `contribution_weight` > 0.5, add a small 'PRIMARY DRIVER' badge in amber above the headline |

### I4. Confidence & Source Count on Predicted Outcome
> **Priority: HIGH** — single most important institutional credibility signal; prevents predictions from reading as AI hallucinations

| Attribute | Specification |
|---|---|
| Position | Directly below the consequence chain pills in the tooltip and in the story panel |
| Format | 'Based on [N] sources — [Confidence tier]' e.g. 'Based on 6 sources — Strong Consensus' |
| Confidence tiers | 1 source = 'Low Confidence'; 2–3 = 'Moderate'; 4–7 = 'Strong Consensus'; 8+ = 'High Consensus' |
| Visual | 11px Inter Light, colour `#8892A4` — should not compete visually with the chain pills |
| Expandable source list | Clicking the confidence line expands a dropdown showing each contributing source: favicon + headline + URL, max 5 shown |

### I5. View Source Button — Styling & Publication Name
> **Priority: Low** — polish item that improves trust and click-through clarity

| Attribute | Specification |
|---|---|
| Text colour | Change from white to `#00F2FF` (cyan) — consistent with all other interactive elements |
| Publication name | Append source name to button label: 'View Source → Reuters' or 'View Source → Bloomberg' |
| Source favicon | Add 16px favicon to the left of the button label |
| Opens in new tab | Ensure `target='_blank' rel='noopener noreferrer'` |

### I6. Topic vs Sector Tag Hierarchy — Visual Differentiation
> **Priority: Medium** — clarifies information hierarchy; aligns tag language with challenge brief terminology

| Attribute | Specification |
|---|---|
| Rename | Change all 'Topic:' labels to 'Theme:' — aligns with brief language ('track how a theme evolves', 'identify when a theme is hot or cool') |
| Theme tag style | Outline-only pill: 1px border `#FFFFFF20`, transparent background, white text 11px — visually secondary |
| Sector tag style | Filled pill: background `#102A43`, cyan text 11px, score number in bold — visually primary |
| Region tag style | Filled pill: background `#1A2A1A` for positive impact or `#2A1010` for negative, score number in matching colour |
| Row order | Theme tags first row, Sector tags second row, Region tags third row |
| Divider | 1px `#FFFFFF08` horizontal rule between the Theme row and the Sector row |
| Clickable tags | Each tag is clickable — Theme tags activate as search filter; Sector tags activate matching map filter |

### I7. Absolute Timestamp on Hover
> **Priority: Low** — institutional detail that signals professional-grade tool design

| Attribute | Specification |
|---|---|
| Default display | Relative: '3h ago' — keep as is |
| On hover | Show absolute: '3h ago · 07 Mar 2026, 02:14 UTC' |
| Format | DD MMM YYYY, HH:MM UTC — always UTC, never local time (institutional standard) |
| Market context annotation | Optional: if timestamp is within 30 minutes of a known market open/close (NYSE, LSE, TSE), add a small badge: 'Near NYSE Open' |

### I8. Divider Between Tag Rows
> **Priority: Low** — 10-minute visual polish, noticeably cleaner card hierarchy

| Attribute | Specification |
|---|---|
| Divider style | 1px solid `#FFFFFF08` — very subtle, barely visible against the dark card background |
| Placement | Between Theme tag row and Sector tag row only |
| Implementation | Single HR element or `border-bottom` on the Theme tag container div |

### UI Review Summary

| Priority | Improvement | Effort | Impact |
|---|---|---|---|
| 1 | I1 — Arrow-chain format for predicted outcome | 1 hour | High — matches brief format exactly |
| 2 | I4 — Confidence & source count on prediction | 30 mins | High — institutional credibility |
| 3 | I3 — Contribution weight indicator on card | 30 mins | Medium — closes heatmap↔panel logic loop |
| 4 | I6 — Theme vs Sector tag hierarchy | 30 mins | Medium — brief language alignment |
| 5 | I2 — Score number legend/tooltip | 15 mins | Medium — removes score ambiguity |
| 6 | I5 — View Source button styling | 15 mins | Low — polish and trust |
| 7 | I7 — Absolute timestamp on hover | 15 mins | Low — institutional detail |
| 8 | I8 — Divider between tag rows | 10 mins | Low — visual polish |

> **Quick wins:** Items I3, I4, I5, I6, I7, and I8 together take under 2 hours and collectively make the story card read as a professional institutional tool. I1 (arrow-chain format) is the single highest-value change.

---

## Implementation Guide

This section provides concrete implementation instructions for every major functional area of GeoNexus. Each subsection covers the library/API to use, the exact data flow, code-level patterns, and common pitfalls.

### IMPL-1: World Map Setup & Country Labels

#### Library Choice

Use `react-simple-maps` over React Leaflet for this use case. React Leaflet is tile-based and requires an internet map provider; `react-simple-maps` renders pure SVG from a local TopoJSON file, giving you full control over country fill colours, zero external tile dependency, and clean path-level event handling.

```bash
npm install react-simple-maps d3-scale topojson-client
```

#### TopoJSON Source

Country geometry comes from a single local file — do not fetch it on every render. Download `world-110m.json` from the topojson/world-atlas GitHub repository (or use the npm package `world-atlas`). Import it directly into your component.

| File | Source | Size |
|---|---|---|
| world-110m.json | `npm install world-atlas` OR download from github.com/topojson/world-atlas | ~100KB — import directly, no fetch needed |
| countries-110m.json | Same package, alternate format | Use this if you need country ISO codes embedded in the geometry |

#### Country Labels — The Visibility Problem

The current prototype shows country labels only for certain countries because `react-simple-maps` renders labels at fixed coordinates regardless of zoom level, causing overlap at low zoom. The correct approach is zoom-aware label rendering.

| Pattern | Implementation |
|---|---|
| Centroid calculation | Use `geoCentroid()` from d3-geo on each country feature to get the true geographic centre — never hardcode lat/lng for country labels |
| Zoom threshold | Store zoom level in React state. Only render `<Marker>` label components when `zoom > 1.5`. At zoom 1.0 (full world view), show no labels |
| Label priority tiers | Tier 1 (zoom >1.5): G20 countries + any country with `intensity_score > 7`. Tier 2 (zoom >2.5): all remaining countries. Tier 3 (zoom >4): city/region level |
| Label content | Country ISO code at low zoom; full country name at zoom >2.5 |
| Overlap prevention | At zoom <2.0, only show the label for the country currently selected or with the highest intensity_score in the viewport |
| Font scaling | `fontSize = Math.max(8, Math.min(14, zoom * 6))` — prevents labels being too large or too small across zoom levels |
| IMPACTED label mode | When in 'IMPACTED' label filter state, only render labels for countries in any active event's `target_regions` array |

#### Zoom & Pan Implementation

| Pattern | Implementation |
|---|---|
| Zoom state | `const [zoom, setZoom] = useState(1);` pass to ZoomableGroup and to label visibility checks |
| Min/max zoom | `minZoom={1} maxZoom={8}` on ZoomableGroup |
| Zoom controls | Custom +/- buttons: `onClick={() => setZoom(z => Math.min(8, z + 0.5))}` |
| Scroll to zoom | ZoomableGroup handles this natively — ensure wheel events are not blocked by a parent `overflow:hidden` container |
| Centre on country | On country click, call `setCenter([longitude, latitude])` with the country's centroid |
| Projection | Use `geoMercator()` projection — standard for financial map dashboards |

#### Country Fill Colour Mapping

| Pattern | Implementation |
|---|---|
| Colour lookup function | `const getCountryFill = (score) => { const levels = ['#0B0E14','#0D2137','#102A43','#1A3550','#243B53','#1A4A7A','#0F5299','#0077CC','#0077FF','#00AAFF','#00F2FF']; return levels[Math.round(score)] ?? levels[0]; }` |
| Applying to SVG | On each `<Geography>` component: `fill={getCountryFill(eventMap[countryISO]?.intensity_score ?? 0)}` |
| Event map | `const eventMap = {}; events.forEach(e => { eventMap[e.origin_region] = e; });` |
| Transition animation | Apply CSS `transition: fill 0.3s ease-in-out` on the Geography style prop |
| Selected country | Keep fill colour but add `stroke #00F2FF 1.5px` |
| Dimming on filter | `opacity = hasRelevantEvents ? 1 : 0.25` when sector filter is active |

---

### IMPL-2: Heatmap Intensity Data & News API Integration

#### Data Flow Overview

Intensity scores are not fetched directly — they are computed from news event data. The flow is: **fetch news articles → call `/api/analyze-event` for each → receive `intensity_score` in response → build eventMap → render country fills.** For the MVP, seed data bypasses the fetch step entirely.

| Phase | Data Source | How intensity_score is obtained |
|---|---|---|
| MVP / Demo | Hardcoded seed JSON file | `intensity_score` is manually set in the seed data for 5–8 countries |
| Live prototype | NewsAPI.org free tier | Fetch top headlines per region → POST to `/api/analyze-event` → GPT returns `intensity_score` in JSON response |
| Production | Paid news data API (Reuters, Bloomberg) | Same flow as live prototype but with higher volume and real-time updates |

#### Seed Data Tips

| Tip | Detail |
|---|---|
| Vary intensities dramatically | Do not set all countries to similar scores — the visual impact of the heatmap depends on high contrast between regions |
| Include historical states | Add a timestamp field to each event and create 3–4 versions of key countries at different intensity levels for different months — enables time slider demo |
| Cover all seed arc origins | Every arc you want to show in the demo must have a corresponding event with `origin_region` and `target_regions` populated |
| Mock source URLs | Use real Reuters/Bloomberg article URLs as `source_url` values — judges may click them |

#### NewsAPI Integration (Live Mode)

| Step | Implementation |
|---|---|
| 1. Server-side proxy | Fetch from NewsAPI inside `/api/fetch-news.js` — never call NewsAPI from the browser (exposes key) |
| 2. Query construction | `GET https://newsapi.org/v2/everything?q={region}+{sector}&sortBy=publishedAt&pageSize=5&apiKey={key}` |
| 3. Region mapping | Map ISO country codes to NewsAPI search terms: `'US' → 'United States economy'`, `'BRA' → 'Brazil economy finance'` |
| 4. Response parsing | Extract `articles[].title`, `articles[].description`, `articles[].url`, `articles[].publishedAt`, `articles[].source.name` |
| 5. Pass to AI analysis | For each article, POST `{ headline: title, body_snippet: description, origin_region: ISO, sector_tags: [] }` to `/api/analyze-event` |
| 6. Cache result | Store computed event objects in a module-level cache object keyed by `origin_region` — expire after 60 minutes |
| 7. Free tier limit | NewsAPI free tier: 100 requests/day. Fetch only on explicit user interaction, never on a polling interval |

---

### IMPL-3: Impact Arcs — SVG Bezier Curves

#### Rendering Approach

Arcs are SVG `<path>` elements rendered inside the same `<ComposableMap>` as the countries. Do not use a separate canvas layer — keeping arcs in the same SVG ensures correct z-ordering and coordinate alignment.

| Pattern | Implementation |
|---|---|
| Coordinate conversion | Use the `useMap()` hook from react-simple-maps OR the projection function from d3-geo to convert `[longitude, latitude]` to SVG `[x, y]` pixel coordinates |
| Bezier curve formula | For two points `[x1,y1]` and `[x2,y2]`: control point = `[(x1+x2)/2, Math.min(y1,y2) - (distance * 0.3)]`. Path: `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}` |
| Arc weight | `strokeWidth={event.arc_weight}` — scales 1–5px based on severity |
| Gradient fill | Define `<linearGradient>` elements inside `<defs>` in the SVG. Reference with `stroke='url(#arcGradient-{event_id})'` |
| Dash-offset animation | Apply CSS: `strokeDasharray='8 4'` and animate `strokeDashoffset` from total path length to 0 — creates the flowing line effect |
| Path length | Use `pathRef.current.getTotalLength()` after mount to get the exact dash offset value |
| Visibility toggle | Arcs hidden by default (opacity: 0). Set opacity: 1 when sector filter is active OR when origin country is selected |
| Hit box | Wrap each arc path in a duplicate transparent path with `strokeWidth={event.arc_weight + 16}` and `opacity={0}` — the invisible fat path captures mouse events |

#### Arc Hover Tooltip

| Pattern | Implementation |
|---|---|
| State | `const [hoveredArc, setHoveredArc] = useState(null)` — stores the event object of the hovered arc |
| Position | Track mouse position with `onMouseMove` on the SVG container. Position tooltip at `{ left: mouseX + 16, top: mouseY - 8 }` |
| Dismiss | `onMouseLeave` on the arc hit-box sets `hoveredArc` to null |
| Content | Render `consequence_chain[]` as pill components connected by → arrows. Add confidence & source count below |
| Z-index | Tooltip must be in a portal (`ReactDOM.createPortal`) rendered to `document.body` — otherwise SVG stacking context clips it |

---

### IMPL-4: Time Slider with Heatmap State Changes

#### The Core Problem

The time slider must make country intensities visibly change as the user scrubs. This requires pre-computing intensity states for every month in your 12-month window and storing them indexed by timestamp. On slider change, look up the matching state and update the eventMap.

| Pattern | Implementation |
|---|---|
| Historical data structure | `const historicalStates = { '2026-01': { BRA: 2, USA: 5, KOR: 3 }, '2026-02': { BRA: 4, USA: 6, KOR: 7 }, ... }` |
| Slider value | Slider value = month index 0–11. Map to date string: `const months = ['2026-01','2026-02',...,'2026-12']` |
| On slider change | `setCurrentMonth(months[sliderValue]);` — triggers re-render with new intensity values |
| Intensity lookup | `const getIntensity = (isoCode) => historicalStates[currentMonth]?.[isoCode] ?? 0` |
| CSS transition | On the Geography fill style: `{ transition: 'fill 0.3s ease-in-out' }` — **this single line makes all country colour changes animated automatically** |
| Arc visibility by time | Filter visible arcs: `events.filter(e => e.timestamp.startsWith(currentMonth))` |
| Milestone pip positions | `(monthIndex / 11) * sliderTrackWidth` pixels from left edge |
| On This Date card | When slider pauses (debounce 500ms), show a card above the slider handle with the top event for that month |

#### Slider Component Implementation

| Pattern | Implementation |
|---|---|
| Library | Use a native HTML `<input type='range'>` — no external library needed |
| Track styling | `input[type=range]::-webkit-slider-runnable-track { height: 4px; background: #FFFFFF20; border-radius: 2px; }` |
| Thumb styling | `input[type=range]::-webkit-slider-thumb { width: 16px; height: 16px; background: #00F2FF; border-radius: 50%; box-shadow: 0 0 8px #00F2FF50; }` |
| Month label | Display current month above the thumb: `position absolute, left = (value/max * 100)%, transform translateX(-50%)` |
| Tabular numerals | `font-variant-numeric: tabular-nums` on the month label — prevents text jumping as month name length changes |
| Pips | Render milestone pips as absolutely positioned `<div>` elements inside the slider container |

---

### IMPL-5: Story Panel & News Bar

#### Panel Layout Architecture

The map and panel must share a flex-column container so the panel expansion compresses the map rather than overlaying it.

| Pattern | Implementation |
|---|---|
| Root layout | `<div style={{ display:'flex', flexDirection:'column', height:'100vh' }}>` |
| Map container | `<div style={{ flex: panelOpen ? '0 0 60%' : '1', transition: 'flex 0.2s cubic-bezier(0.16,1,0.3,1)' }}>` |
| Panel container | `<div style={{ flex: panelOpen ? '0 0 40%' : '0 0 48px', overflow: 'hidden', transition: 'flex 0.2s cubic-bezier(0.16,1,0.3,1)' }}>` |
| Resize handle | Absolutely positioned div at top of panel: `cursor: ns-resize`. Use `onMouseDown` to start drag, `onMouseMove` on document to update panel height |
| Panel open trigger | Country click sets `selectedCountry` ISO code in state and sets `panelOpen = true` |
| Panel close trigger | ESC key listener, close button click, or click on map canvas with no country target |

#### Fetching Story Panel Data

| Pattern | Implementation |
|---|---|
| Trigger | `useEffect` watching `selectedCountry` — fires when `selectedCountry` changes |
| Cache check | Before fetching, check `sessionStorage.getItem('panel-' + isoCode)` — if present, parse and use directly |
| Fetch | `POST /api/analyze-event` with `{ origin_region: isoCode, headline, body_snippet, sector_tags: activeFilters }` |
| Loading state | Show skeleton cards (animated grey placeholder blocks) while fetch is in progress — never show an empty panel |
| Cache write | After successful fetch: `sessionStorage.setItem('panel-' + isoCode, JSON.stringify(data))` |
| Error state | If fetch fails, fall back to seed data for that country — never show an error message to judges during demo |

#### Tab Implementation

| Pattern | Implementation |
|---|---|
| State | `const [activeTab, setActiveTab] = useState('stories')` — values: `'stories' \| 'impact' \| 'sectors'` |
| Tab bar | Active tab: `border-bottom: 2px solid #00F2FF; color: #00F2FF`. Inactive: `color: #8892A4` |
| Content switching | Conditional render: `{activeTab === 'stories' && <StoriesTab />}` etc. — all tab data is loaded at once, switching is instant |
| Stories tab sort | `stories.sort((a,b) => b.contribution_weight - a.contribution_weight)` |
| Contribution weight bar | `borderLeft: \`4px solid ${getCountryFill(Math.round(story.contribution_weight * 10))}\`` |
| Country Impact click | `onClick={() => { setSelectedCountry(row.country_code); setActiveTab('stories'); }}` |
| Sector card grid | `CSS Grid: gridTemplateColumns: 'repeat(2, 1fr)'` for the sector cards |

---

### IMPL-6: OpenAI Two-Step Prompt Chain

#### Route: /api/analyze-event.js

This is the core intelligence route. The two-step approach runs extraction first, then reasoning — producing more accurate and consistent outputs than a single combined prompt.

| Step | System Prompt | User Prompt | Expected Output |
|---|---|---|---|
| Step 1 — Extraction | You are a financial data extraction system. Extract structured facts from news articles. Respond only in valid JSON. No markdown, no explanation. | Article: `{headline}\n\n{body_snippet}\n\nExtract: { event_type, origin_country_iso, affected_sectors[], magnitude_estimate (1-10), key_entities[] }` | `{ event_type: 'trade_policy', origin_country_iso: 'BRA', affected_sectors: ['commodities','energy'], magnitude_estimate: 7, key_entities: ['Petrobras','USDA'] }` |
| Step 2 — Reasoning | You are a macro-financial risk analyst. Given structured event data and regional context, generate consequence chains and sector predictions. Respond only in valid JSON. No markdown. | `Event: {step1Output}\n\nGenerate: { intensity_score (0-10), story_summary (2 sentences), consequence_chain [{ label, direction, type }], impacted_countries [...], sector_predictions [...], source_count }` | Full structured event object |

| Implementation detail | Specification |
|---|---|
| Model | `gpt-4o-mini` for Step 1 (cheap extraction task); `gpt-4o` for Step 2 (reasoning task) |
| Temperature | 0.2 for both steps — low temperature produces consistent JSON structure |
| Max tokens | Step 1: 300 tokens. Step 2: 800 tokens |
| JSON parsing | Wrap `JSON.parse` in try/catch. If parse fails, retry once with an added prompt: 'Your previous response was not valid JSON. Respond with only the JSON object, no other text.' |
| Fallback | If both attempts fail, return the seed event data for that country — the demo must never break |
| Cost estimate | ~$0.003 per country click using gpt-4o-mini + gpt-4o mix — $5 credit covers ~1,600 panel opens |
| Groq alternative | Replace OpenAI client with Groq SDK (same interface, different base URL). Use `llama-3.1-70b-versatile`. Free tier. |

---

### IMPL-7: Hot Themes Panel

#### Data Computation

Hot themes are derived from the active event data — no separate API call needed.

| Pattern | Implementation |
|---|---|
| Theme definition | A theme is a `(sector_tag, region_group)` pair. Map each event to a theme using its `sector_tags[0]` and a region group lookup |
| Region groups | `const regionGroups = { BRA:'LATAM', ARG:'LATAM', USA:'AMERICAS', CAN:'AMERICAS', DEU:'EUROPE', GBR:'EUROPE', CHN:'APAC', KOR:'APAC', JPN:'APAC', SAU:'MENA', ... }` |
| Theme intensity | For each theme, sum `intensity_scores` of all events with matching `sector_tag` and `region_group` |
| Velocity delta | `velocity_delta = currentThemeIntensity - previousPeriodThemeIntensity` |
| Theme display name | `{ 'commodities_LATAM': 'Brazil Commodities', 'central_bank_AMERICAS': 'US Fed Policy', 'semiconductors_APAC': 'APAC Chip Supply' }` |
| Sort | Sort themes by `Math.abs(velocity_delta)` descending |
| Top N | Display top 3 themes only — more than 3 creates visual noise |
| Hot badge threshold | `velocity_delta > 2.0` → HOT badge (red). `velocity_delta < -1.0` → COOLING badge (muted blue) |

#### Click Behaviour

| Action | Implementation |
|---|---|
| Click theme row | 1. `setActiveSectorFilter(theme.sector_tag)` 2. `setMapCenter(regionGroupCentroid[theme.region_group])` |
| Region centroids | `const regionGroupCentroid = { LATAM: [-55, -15], AMERICAS: [-95, 38], EUROPE: [15, 52], APAC: [120, 35], MENA: [45, 25] }` |

---

### IMPL-8: Risk Implication Banner

The banner renders at the top of the screen when a country is selected or an arc is hovered. It pulls the first `consequence_chain` from the selected event and renders it as a horizontal pill chain. No new data fetching required.

| Pattern | Implementation |
|---|---|
| Render condition | Show banner when: `selectedCountry !== null AND selectedEvent?.consequence_chain?.length > 0` |
| Position | Fixed div, `top: 48px` (below the nav bar), `left: 0, right: 0, zIndex: 100` |
| Chain render | `consequence_chain.map((step, i) => <><ChainPill step={step} />{i < chain.length-1 && <Arrow />}</>)` |
| ChainPill colours | `origin` → `background: #00F2FF20, color: #00F2FF`. `intermediate` → `background: #FFB30020, color: #FFB300`. `outcome up` → `background: #00C85320, color: #00C853`. `outcome down` → `background: #FF4B4B20, color: #FF4B4B` |
| Arrow symbol | `→` in muted grey (`#8892A4`), margin 0 6px |
| Multiple chains cycling | Show '1 / 3' counter and left/right chevron buttons to cycle. Store `activeChainIndex` in state |
| Dismiss button | X icon right side. `onClick={() => setSelectedCountry(null)}` — dismissing the banner also deselects the country |
| Loading state | If `consequence_chain` is not yet loaded, show: '⚡ Analysing risk implications...' with a pulsing animation |

---

### IMPL-9: Alert Nodes & Ripple Animation

| Pattern | Implementation |
|---|---|
| Rendering | Use `<Marker>` from react-simple-maps. Place at `event.origin_region` centroid coordinates |
| Centroid lookup | `const centroids = {}; features.forEach(f => { centroids[f.id] = geoCentroid(f); })` |
| Base dot | `<circle r={6} fill='#00F2FF' stroke='white' strokeWidth={1} />` |
| Ripple rings | `@keyframes ripple { 0% { r: 6; opacity: 0.4; } 100% { r: 20; opacity: 0; } }`. Apply with `animation: ripple 2s ease-out infinite`. Second ring: `animation-delay: 1s` |
| Critical vs normal | Normal node: single slow ripple (3s). Critical alert (`intensity > 8`): triple ring ripple at 1.5s interval |
| Hover tooltip | `onMouseEnter` sets `hoveredNode` state. Render tooltip via portal at mouse coordinates |
| Click | `onClick={() => { setSelectedCountry(event.origin_region); setPanelOpen(true); }}` |
| Scale with zoom | `r={6 / zoom}` to keep node size consistent regardless of zoom level |

---

### IMPL-10: Sector Filter Sidebar

| Pattern | Implementation |
|---|---|
| State | `const [activeSectors, setActiveSectors] = useState([])` — array of active `sector_tag` strings |
| Toggle logic | `setActiveSectors(prev => prev.includes(tag) ? prev.filter(s => s !== tag) : [...prev, tag])` |
| Arc filter | `const visibleArcs = activeSectors.length === 0 ? allArcs : allArcs.filter(e => e.sector_tags.some(t => activeSectors.includes(t)))` |
| Country dimming | `const isRelevant = (isoCode) => activeSectors.length === 0 \|\| events.some(e => e.origin_region === isoCode && e.sector_tags.some(t => activeSectors.includes(t)))` |
| Dim style | `opacity: isRelevant(countryISO) ? 1 : 0.2` on Geography fill |
| Active icon glow | Apply `boxShadow: '0 0 10px #00F2FF80'` to the active sector icon button |
| Region filter | Use a separate `regionFilter` state and filter the features array before rendering |
| Combined filters | Arc visibility = sectorFilter AND regionFilter must both pass. Country visibility = regionFilter only (sector filter dims, not hides) |

---

### IMPL-11: Telegram Watchlist Alerts

| Step | Implementation |
|---|---|
| 1. Create bot | Message @BotFather on Telegram → /newbot → get your BOT_TOKEN. Store in `.env` as `TELEGRAM_BOT_TOKEN` |
| 2. Get chat_id | User must message your bot first. Call `GET https://api.telegram.org/bot{TOKEN}/getUpdates` to retrieve the `chat_id` |
| 3. Watchlist UI | Store watchlist as array of `{ theme, sector_tag, region_group, chat_id }` in localStorage |
| 4. Alert trigger | In `/api/fetch-news.js`, after computing new events: compare new `intensity_scores` against previous scores. If delta > threshold for a watchlisted theme, call `/api/send-alert` |
| 5. Send alert route | `POST to https://api.telegram.org/bot{TOKEN}/sendMessage` with `{ chat_id, text: formatAlertMessage(event), parse_mode: 'HTML' }` |
| 6. Message format | `<b>⚡ GeoNexus Alert</b>\n\n<b>{event.title}</b>\nRegion: {country}\n\nRisk: {chain[0].label} → {chain[1].label} → {chain[2].label}\n\n<a href='{source_url}'>View Source</a>` |
| 7. Demo shortcut | Add a 'Test Alert' button in the watchlist UI that immediately fires a send-alert call with a hardcoded event |

---

### IMPL-12: Briefing Export (PDF)

| Pattern | Implementation |
|---|---|
| Library | `npm install jspdf html2canvas` — use html2canvas to capture a hidden print-layout DOM element, then pass the canvas to jsPDF |
| Print layout | Create a hidden `<div id='briefing-print'>` outside the main UI. Style with white background, dark text — intentionally different from the dark UI |
| Content assembly | On button click: 1. Collect top 3 hot countries from eventMap. 2. For each: get top 2 stories + top sector prediction + top consequence chain step. 3. Inject into the print layout div. 4. Call html2canvas → jsPDF |
| PDF structure | Title: 'GeoNexus Macro Briefing — {date}'. Section per hot region. Consequence chain as text with → arrows. Sector summary table. Source URLs as footnotes |
| File naming | `doc.save('GeoNexus-Briefing-{YYYY-MM-DD}.pdf')` |
| Button placement | Top-right of map nav bar. Icon: document with down-arrow. Label: 'Export Briefing'. Show a loading spinner while html2canvas renders |
| Fallback | If html2canvas fails (CORS on external images), fall back to plain text using `doc.text()` calls directly in jsPDF |

---

### IMPL-13: Onboarding Tooltip Layer

| Pattern | Implementation |
|---|---|
| State | `const [tourStep, setTourStep] = useState(0); const [tourActive, setTourActive] = useState(!sessionStorage.getItem('tour_done'))` |
| Tour steps array | `const tourSteps = [{ target: '#map-canvas', text: 'Countries glow blue based on macro activity intensity...' }, { target: '.alert-node-demo', text: 'Pulsing nodes mark specific named events...' }, ...]` |
| Target highlighting | Apply `box-shadow: 0 0 0 4px #00F2FF, 0 0 0 8px #00F2FF40` via a dynamically added CSS class |
| Tooltip position | Calculate position relative to the target element's `getBoundingClientRect()`. Prefer above or below based on available viewport space |
| Tooltip style | Glassmorphism: background `#121212` 90% opacity, 20px blur, 1px `#00F2FF` border, 240px width |
| Navigation buttons | 'Next →' and '← Back' buttons. Final step shows 'Get Started' button that calls `setTourActive(false)` and `sessionStorage.setItem('tour_done', '1')` |
| Skip option | 'Skip tour' link in small muted text below the tooltip on step 1 only |
| Backdrop | Semi-transparent backdrop div (`background #00000060`) behind tooltip but above map |
| No external library | Build manually — Shepherd.js or Intro.js add ~30KB of overhead for what is essentially 5 positioned divs |

> **Implementation Guide Summary:** 13 subsections cover: Map setup & country labels (react-simple-maps + TopoJSON + zoom-aware labels), Heatmap data flow (seed → NewsAPI → OpenAI), Impact arc rendering (SVG Bezier + dash-offset animation), Time slider state changes (historicalStates lookup + CSS transitions), Story panel architecture (flex-column layout + session cache), OpenAI two-step prompt chain (extraction → reasoning), Hot Themes computation (client-side velocity delta), Risk banner (consequence_chain pill renderer), Alert nodes (Marker + ripple CSS), Sector filter (activeSectors state + dimming), Telegram alerts (BotFather setup + send-alert route), Briefing export (jsPDF + html2canvas), and Onboarding tour (step state + target highlighting).

---

## Appendix: Quality Checklist

| Check | Status |
|---|---|
| Problem clearly defined with evidence (hackathon brief + 2026 market context) | ✓ |
| Solution aligns with user needs (asset manager personas) and business goals | ✓ |
| Requirements are specific and measurable (acceptance criteria per epic) | ✓ |
| Technical feasibility validated (React + React Leaflet + OpenAI API — all freely available) | ✓ |
| Success metrics defined and aligned with hackathon judging criteria (5 × 20%) | ✓ |
| Risks identified with concrete mitigation plans | ✓ |
| Design system specified to token level for Figma execution | ✓ |
| Mentor feedback incorporated (core algorithms > database complexity) | ✓ |
| No extensive backend / auth / DB complexity in MVP scope | ✓ |
| GitHub README guidance included (product description, .env security) | ✓ |
| Contextual News Bar feature fully specified (ticker, story panel, country impact, sector market) | ✓ |
| New data model fields defined (contribution_weight, story_summary, impacted_countries, sector_predictions) | ✓ |
| 20 recommended/gap features specified with effort estimates and criterion mapping | ✓ |
| Implementation priority order defined for 48-hour sprint constraint | ✓ |
| Problem statement gap analysis completed against all 6 challenge requirements | ✓ |
| 6 targeted gap-closing features specified with acceptance criteria and demo strategy | ✓ |
| Risk Implication Banner specified using exact arrow-chain format from challenge brief | ✓ |
| UI review completed against prototype screenshots — 8 story card & tooltip refinements specified | ✓ |
| Arrow-chain consequence format specified to match challenge brief bonus criterion verbatim | ✓ |
| Confidence & source count provenance system specified for institutional credibility | ✓ |
| Implementation Guide added — 13 subsections covering all major functional areas | ✓ |
| Country label zoom-aware rendering strategy specified (react-simple-maps + centroid + tier system) | ✓ |
| OpenAI two-step prompt chain specified with exact system/user prompts and JSON schemas | ✓ |
| Time slider historical state pattern specified (historicalStates lookup + CSS fill transitions) | ✓ |

---

*GeoNexus PRD · FinTech Innovator's Hackathon 2026 · Last updated March 2026*
