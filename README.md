# Overcast — Weather App Mockup

> *"Overcast, a small almanac"* — A tactile skeuomorphic/neumorphic weather dashboard mockup built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**, structured around **Atomic Design** (`atoms`, `molecules`, `organisms`, and `templates`).

---

## Application Views (`DashboardTemplate`)

`src/components/templates/DashboardTemplate.tsx` composes the responsive two-column desktop grid (`lg:grid-cols-[1.35fr_1fr]`) and single-column mobile stack, supporting both warm parchment **Light** and charcoal **Dark** themes.

### Light Mode (Desktop · 1280px)

![Overcast Dashboard — Light Mode](docs/snapshots/dashboard-light.png)

### Dark Mode (Desktop · 1280px)

![Overcast Dashboard — Dark Mode](docs/snapshots/dashboard-dark.png)

### Responsive Mobile Layout (390px)

<p align="center">
  <img src="docs/snapshots/dashboard-mobile.png" alt="Overcast Dashboard — Mobile 390px" width="360" />
</p>

---

## Visual Component Catalog

All UI primitives live under `src/components/` and use custom neumorphic utility layers defined in `src/index.css` (`.sk-raised`, `.sk-raised-sm`, `.sk-inset`, `.sk-press`, and `.sk-orb`).

### Organisms (`src/components/organisms/`)

#### 1. `Header` (`src/components/organisms/Header.tsx`)
Displays the editorial masthead (`Field Notes / Weather` + *Instrument Serif* title), `°C` / `°F` unit toggle buttons, the `ThemeToggle` switch, and horizontally scrollable city selector pills (*Lisbon*, *Reykjavík*, *Kyoto*, *New York*, *Nairobi*).

![Header Organism](docs/snapshots/organism-header.png)

#### 2. `CurrentConditions` (`src/components/organisms/CurrentConditions.tsx`)
Hero weather card featuring the active country and city heading, oversized tabular *Instrument Serif* temperature readout, condition summary, `High` / `Low` / `Feels` inset pills, and an animated glowing condition orb (`.sk-orb`) housing `WeatherIcon`.

![CurrentConditions Organism](docs/snapshots/organism-current-conditions.png)

#### 3. `HourlyStrip` (`src/components/organisms/HourlyStrip.tsx`)
Horizontally scrollable strip (`Next hours`) rendering 8 `HourlyItem` capsules, highlighting the current hour (`Now`) with an inset depression.

![HourlyStrip Organism](docs/snapshots/organism-hourly-strip.png)

#### 4. `ForecastList` (`src/components/organisms/ForecastList.tsx`)
Raised five-day outlook card (`Five days`) computing the multi-day temperature span (`min` to `max`) and rendering normalized range bars across five `DayRow` items.

![ForecastList Organism](docs/snapshots/organism-forecast-list.png)

#### 5. `StatsGrid` (`src/components/organisms/StatsGrid.tsx`)
Responsive `2×3` / `3×2` grid of `StatTile` cards surfacing **Humidity** (with percentage gauge), **Wind** (with speed hint), **UV Index** (with 0–11 exposure gauge), **Pressure**, **Visibility**, and **Daylight** (sunrise & sunset).

![StatsGrid Organism](docs/snapshots/organism-stats-grid.png)

#### 6. `DevPanel` (`src/components/organisms/DevPanel.tsx`)
Floating live viewport badge (`dev · <breakpoint> <width>px`) that expands an interactive drawer with two tabs:
- **Tools**: Override weather conditions (`sunny`, `partly`, `cloudy`, `rain`, `storm`, `snow`, `fog`), shift temperatures (`-20°` to `+20°`), simulate a `2s` slow network transition, and inspect live JSON state.
- **Antigravity + MCP**: Quick-start workflow guide and copyable `mcp_config.json` snippet.

| `DevPanel` — Tools Tab | `DevPanel` — Antigravity + MCP Tab |
| :---: | :---: |
| ![DevPanel Tools Tab](docs/snapshots/organism-dev-panel-tools.png) | ![DevPanel MCP Tab](docs/snapshots/organism-dev-panel-mcp.png) |

---

### Molecules (`src/components/molecules/`)

| Component | Source | Description | Snapshot |
| :--- | :--- | :--- | :---: |
| **`ThemeToggle`** | `src/components/molecules/ThemeToggle.tsx` | Wraps the `Switch` atom with custom Sun & Moon SVG icons to toggle between light and dark themes. | ![ThemeToggle Molecule](docs/snapshots/molecule-theme-toggle.png) |
| **`HourlyItem`** | `src/components/molecules/HourlyItem.tsx` | Vertical capsule combining `Label`, `WeatherIcon`, and `Temperature` in active (`sk-inset`) or upcoming (`sk-raised-sm`) states. | ![HourlyItem Molecule](docs/snapshots/molecule-hourly-item.png) |
| **`DayRow`** | `src/components/molecules/DayRow.tsx` | Five-column forecast row pairing weekday `Label`, `WeatherIcon`, low/high `Temperature`, and a proportional sky-to-accent range bar. | ![DayRow Molecule](docs/snapshots/molecule-day-row.png) |
| **`StatTile`** | `src/components/molecules/StatTile.tsx` | Raised metric card displaying a `Label`, large serif value with optional unit, optional child gauge bar, and contextual hint copy. | ![StatTile Molecule](docs/snapshots/molecule-stat-tile.png) |

---

### Atoms (`src/components/atoms/`)

#### `WeatherIcon` (`src/components/atoms/WeatherIcon.tsx`)
Custom vector weather iconography supporting all 7 conditions (`sunny`, `partly`, `cloudy`, `rain`, `storm`, `snow`, `fog`), styled dynamically via theme CSS variables (`--accent`, `--sky`, `--muted`, `--fg`).

![WeatherIcon Atom — 7 Weather Conditions](docs/snapshots/atom-weather-icons.png)

#### Core UI Primitives

| Component | Source | Description | Snapshot |
| :--- | :--- | :--- | :---: |
| **`Button`** | `src/components/atoms/Button.tsx` | Tactile pill button supporting pressed/selected (`sk-inset text-accent`, `aria-pressed="true"`) and raised interactive (`sk-raised-sm sk-press`) states. | ![Button Atom](docs/snapshots/atom-button.png) |
| **`Switch`** | `src/components/atoms/Switch.tsx` | Accessible `role="switch"` inset track (`84×44px`) with a sliding raised thumb (`sk-raised-sm`) and dual-state icon slots. | ![Switch Atom](docs/snapshots/atom-switch.png) |
| **`Temperature`** | `src/components/atoms/Temperature.tsx` | `tabular-nums` temperature formatter that converts Celsius values on the fly via `toUnit(value, unit)` with optional degree symbol. | ![Temperature Atom](docs/snapshots/atom-temperature.png) |
| **`Label`** | `src/components/atoms/Label.tsx` | Uppercase tracked `DM Mono` (`11px`, `tracking-[0.18em]`) metadata caption used across cards, controls, and headers. | ![Label Atom](docs/snapshots/atom-label.png) |

---

## Tech Stack & Design Tokens

- **Framework**: React 19 + TypeScript 5
- **Bundler**: Vite 8 (`@vitejs/plugin-react`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties in `src/index.css`
- **Typography**:
  - Display: *Instrument Serif* (`--font-display`)
  - Body: *DM Sans* (`--font-sans`)
  - Technical / Labels: *DM Mono* (`--font-mono`)
- **Formatter**: `oxfmt`

---

## Getting Started

### Prerequisites
- **Node.js** `22+`
- **pnpm** `10+`

### Install Dependencies

```bash
pnpm install
```

### Run the Development Server

Starts Vite on `http://localhost:8443` (configurable via `PORT`):

```bash
pnpm dev
```

### Build & Preview Production Bundle

```bash
pnpm build
pnpm preview
```

### Format Source Files

```bash
pnpm format
```

---

## Project Structure

```text
.
├── docs/
│   └── snapshots/                  # Visual snapshots of templates, organisms, molecules, and atoms
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── atoms/                  # Button, Label, Switch, Temperature, WeatherIcon
│   │   ├── molecules/              # DayRow, HourlyItem, StatTile, ThemeToggle
│   │   ├── organisms/              # CurrentConditions, DevPanel, ForecastList, Header, HourlyStrip, StatsGrid
│   │   └── templates/              # DashboardTemplate
│   ├── data/
│   │   └── weather.ts              # Mock city datasets, weather conditions, and °C/°F conversion
│   ├── hooks/
│   │   ├── useBreakpoint.ts        # Live viewport width & breakpoint label hook
│   │   └── useTheme.ts             # Light/dark theme state synced with document root & prefers-color-scheme
│   ├── App.tsx                     # Root stateful dashboard controller
│   ├── index.css                   # Tailwind CSS v4 setup, theme tokens, and neumorphic surface classes
│   └── main.tsx                    # React DOM root mount
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
