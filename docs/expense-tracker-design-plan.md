# Expense Tracker Design Plan

## Scope (Design First)
This document covers UI/UX structure only for the expense tracker.
We are intentionally not defining API endpoints yet.

Platforms tracked:
- LiveKit
- Cartesia
- Deepgram

Business model:
- Each client has its own API key set for these 3 providers.
- Spend and usage are grouped per client and also summarized globally.
- A wallet funds platform spending via automatic payments.

## Information Architecture

### 1. Overview Page (Dashboard)
Goal:
- Global health snapshot across all clients and all providers.

Sections:
- Top summary KPIs:
  - Total Spend (month to date)
  - Spend by provider (LiveKit, Cartesia, Deepgram)
  - Active Clients
- Wallet section:
  - Current balance
  - Total deposits this month
  - Auto-pay debits this month
  - Days remaining estimate (based on current burn)
- Spend trend:
  - Monthly/weekly spend trend chart
- Top clients:
  - Highest spending clients this period
- Recent charges:
  - Last transactions with provider/client tags

### 2. Costs Page
Goal:
- Detailed cost visibility with client-first analysis.

Sections:
- Filter bar:
  - Date range
  - Client selector
  - Provider selector
  - Status tags
- Cost by client table:
  - Client name
  - API key prefix/group
  - LiveKit cost
  - Cartesia cost
  - Deepgram cost
  - Total
- Comparison visuals:
  - Stacked bar by client
  - Provider split donut/pie
- Budget tracking:
  - Global budget utilization
  - Per-client budget utilization
- Billing history:
  - Chronological list of cost events

### 3. Usage Page
Goal:
- Operational usage metrics tied to spend drivers.

Sections:
- Usage KPIs:
  - LiveKit session count and room minutes
  - Cartesia character count / generated audio units
  - Deepgram transcription minutes/tokens
- Provider tabs/cards:
  - LiveKit usage chart and trend
  - Cartesia usage chart and trend
  - Deepgram usage chart and trend
- Client usage ranking:
  - Top clients by usage volume
- Correlation block:
  - Usage vs cost (for anomaly spotting)
- Activity feed:
  - Recent usage events by client and provider

### 4. Settings Page
Goal:
- Manage clients and provider key attachments.

Sections:
- Client management:
  - Add client
  - Edit client name/status
  - Archive/deactivate client
- API key mapping per client:
  - LiveKit key field
  - Cartesia key field
  - Deepgram key field
  - Connection/validation badge
- Billing preferences:
  - Currency
  - Wallet defaults
  - Budget defaults
- Alerts configuration:
  - Threshold alerts
  - Monthly budget alerts
  - Low-wallet-balance alerts
- Audit trail:
  - Key/client setting changes timeline

## Design System Direction

### Visual Theme
- Style: dark navy base + blue accents
- Tone: clean fintech/ops dashboard
- Accessibility: high-contrast text and chart colors

### Core Tokens (initial)
- App background: `#0F172A`
- Sidebar background: `#0A1628`
- Card background: `#1E293B`
- Secondary surface: `#1A2744`
- Border: `#334155`
- Primary text: `#F1F5F9`
- Secondary text: `#94A3B8`
- Accent blue: `#3B82F6`
- Success: `#22C55E`
- Warning: `#F59E0B`
- Danger: `#EF4444`

### Component Set
- Sidebar navigation
- Page header with action buttons
- Filter chips/dropdowns
- KPI cards
- Data table with fixed-width numeric columns
- Progress bars
- Line/bar charts
- Status badges
- Wallet balance card
- Empty/error/loading states

## File Plan (Design Deliverables)

### Design File Structure
- `pencil-new.pen`
  - `AI Agent Expenses Dashboard` (Overview page)
  - `AI Agent Expenses Dashboard - Costs`
  - `AI Agent Expenses Dashboard - Usage`
  - `AI Agent Expenses Dashboard - Settings`

### Supporting Docs
- `docs/expense-tracker-design-plan.md` (this file)
- `docs/expense-tracker-copy.md` (optional: UI text/copy source)
- `docs/expense-tracker-components.md` (optional: reusable component specs)

## Per-Page Content Checklist

### Overview
- Global spend KPIs
- Wallet card
- Spend trend chart
- Top clients list
- Recent charges table

### Costs
- Filter bar
- Cost-by-client table
- Provider split chart
- Budget tracking cards
- Billing history table

### Usage
- Provider usage KPIs
- Usage trend charts
- Client usage ranking
- Usage events table

### Settings
- Client CRUD panel
- Per-client API key mapping panel
- Alerts/budget settings panel
- Audit changes panel

## UI Rules
- Keep numeric columns right-aligned in tables.
- Avoid text overflow between cards; prioritize fixed widths and clipping.
- Preserve consistent spacing (8/12/16/24 rhythm).
- Keep provider colors consistent across all pages:
  - LiveKit: purple-blue family
  - Cartesia: cyan-blue family
  - Deepgram: amber family
- Use the same wallet widget style in Overview and Settings.

## Next Design Steps
1. Finalize component specs (table, KPI card, chart card, wallet card).
2. Lock page wireframes for all four pages.
3. Build high-fidelity layout variants in `pencil-new.pen`.
4. Validate consistency (spacing, typography, colors, states).
5. Prepare for data-binding phase after UI approval.

## UX Principles
- One-screen clarity: each page should answer one question fast.
- Client-first analysis: always allow filtering/grouping by client.
- Cost-to-usage context: pair spend visuals with usage drivers.
- Visual trust: show timestamps and status badges for freshness.
- Safe operations: key and settings flows require clear confirmation states.

## Navigation & Page Intent
- `Overview`: "How much am I spending overall and what is my wallet health?"
- `Costs`: "Where is money going by client/provider and how is it trending?"
- `Usage`: "What usage is generating spend and where are anomalies?"
- `Settings`: "How do I manage clients, keys, budgets, and alerts safely?"

## Global Header Spec
- Left:
  - Page title
  - Subtext line with period + context
- Right:
  - Secondary action (export/log)
  - Primary action (create/save)
- Optional row under header:
  - Last sync time: `Last synced 2m ago`
  - Sync status badge: `Healthy`, `Delayed`, `Failed`

## Page Copy (Ready To Use)

### Overview Copy
- Title: `Agent Expenses Overview`
- Subtitle: `Global spend across all clients, providers, and wallet activity`
- KPI labels:
  - `Total Spend (MTD)`
  - `LiveKit Spend`
  - `Cartesia Spend`
  - `Deepgram Spend`
  - `Active Clients`
- Wallet card:
  - Title: `Wallet Balance`
  - Helper: `Auto-pays provider charges as they occur`
  - Rows: `Current Balance`, `Deposits (MTD)`, `Auto-pay Debits (MTD)`, `Projected Runway`
- Table title: `Recent Charges`
- Empty state: `No charges yet for this period`

### Costs Copy
- Title: `Cost Analysis`
- Subtitle: `Client and provider breakdown with budget visibility`
- Filter labels:
  - `Date Range`
  - `Client`
  - `Provider`
  - `Status`
- Main table title: `Cost by Client`
- Table columns:
  - `Client`
  - `API Group`
  - `LiveKit`
  - `Cartesia`
  - `Deepgram`
  - `Total`
- Side cards:
  - `Provider Split`
  - `Budget Utilization`
  - `Optimization Opportunities`
- Billing section title: `Billing History`

### Usage Copy
- Title: `Usage Metrics`
- Subtitle: `Sessions, minutes, and tokens that drive spend`
- KPI labels:
  - `LiveKit Sessions`
  - `LiveKit Room Minutes`
  - `Cartesia Characters`
  - `Deepgram Minutes`
- Section titles:
  - `Traffic by Hour`
  - `Usage by Provider`
  - `Top Clients by Usage`
  - `Usage Events`
- Correlation card:
  - Title: `Usage vs Cost`
  - Helper: `Spot anomalies where spend rises faster than usage`

### Settings Copy
- Title: `Workspace Settings`
- Subtitle: `Manage clients, keys, budgets, and alerts`
- Blocks:
  - `Client Management`
  - `Provider API Keys`
  - `Budget & Alerts`
  - `Audit Trail`
- Client actions:
  - `Add Client`
  - `Edit Client`
  - `Archive Client`
- Key actions:
  - `Save Key`
  - `Rotate Key`
  - `Test Connection`
- Alert actions:
  - `Enable Threshold Alert`
  - `Enable Low Wallet Alert`
  - `Save Alert Rules`

## Component Specs (Detailed)

### 1. Sidebar
- Width: `240`
- Items: `Overview`, `Costs`, `Usage`, `Settings`
- Active state:
  - Fill: `#1D3461`
  - Text/Icon: `#FFFFFF`
- Inactive state:
  - Transparent fill
  - Text: `#94A3B8`
  - Icon: `#6B7280`

### 2. KPI Card
- Height: fit content
- Padding: `16-18`
- Corner radius: `12`
- Border: `1px #334155`
- Content order:
  - Label (12)
  - Value (22-26)
  - Delta/footnote (11-12)
- Delta states:
  - Positive: `#22C55E`
  - Neutral: `#94A3B8`
  - Risk: `#F59E0B` or `#EF4444`

### 3. Wallet Card
- Mandatory fields:
  - Balance (large)
  - Inflow / Outflow
  - Runway
  - Last top-up timestamp
- Progress indicator:
  - 0-59% safe
  - 60-84% warning
  - 85-100% critical

### 4. Data Table
- Header row fill: `#131E31`
- Row separators: `inside bottom 1px #334155`
- Numeric columns:
  - Fixed width
  - Right-aligned text
- Status badge styles:
  - `Paid`: green
  - `Processing`: amber
  - `Failed`: red

### 5. Chart Card
- Header:
  - Title left
  - Period selector right
- Body:
  - Primary plot area
  - Legend row
- Legend color lock:
  - LiveKit: purple-blue
  - Cartesia: cyan
  - Deepgram: amber

### 6. Form Card (Settings)
- Label + helper + input pattern
- Key input mode:
  - Masked by default
  - Reveal toggle icon
- Validation states:
  - Default
  - Success
  - Error with inline reason

## Interaction Rules
- Filters apply globally to page widgets unless explicitly scoped.
- Date range change updates cards/charts/tables together.
- Provider chips are multi-select on `Costs` and `Usage`.
- Sorting defaults:
  - Costs table: `Total DESC`
  - Usage ranking: `Usage DESC`
- Hover behavior:
  - Row hover tint: subtle (`#1A2744`)
  - Tooltip on chart points and compact bars

## Layout & Responsiveness
- Desktop target: `1440x900+`
- Tablet target: `1024`
- Mobile target: `390-430` (stack cards vertically)
- Breakpoint behavior:
  - 3-column sections collapse to 2 then 1
  - Side cards move under primary chart/table on smaller widths
- Preserve minimum readable widths:
  - Table cards: `>= 680` desktop, horizontal scroll allowed below
  - Side metric cards: `>= 260`

## Data Display Rules (UI Level)
- Currency format: `$1,234.56`
- Abbreviations:
  - Thousands: `K`
  - Millions: `M`
- Date format:
  - Short: `Feb 19, 2026`
  - Table period: `Feb 1 - Feb 15`
- Percent format:
  - One decimal place for deltas (`+12.4%`)
- Negative values:
  - Prefix `-` and danger color

## Empty, Loading, and Error States
- Loading:
  - Skeleton cards and table rows (no spinner-only screens)
- Empty:
  - Friendly message + clear action (`Add Client`, `Adjust Filters`)
- Error:
  - Compact alert bar at top of card
  - Retry action text button
- No filter match:
  - `No data matches your current filters`

## Accessibility & QA Requirements
- Contrast target: WCAG AA minimum for text and key chart labels.
- Keyboard access:
  - Tab through filters, table rows, form fields, and actions.
- Focus style:
  - Visible focus ring with blue accent.
- Chart accessibility:
  - Non-color indicator in legends where possible (icon/pattern/label).

## Handoff Checklist (Design Ready)
- All 4 pages have:
  - Final header copy
  - Complete empty/loading/error states
  - Responsive behavior defined
  - Status and validation states defined
- All components are reusable and named consistently in `pencil-new.pen`.
- Table columns do not overflow card bounds.
- Provider colors and labels are consistent across pages.
