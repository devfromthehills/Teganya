---
name: Teganya
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#3d4a42'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#6d7a72'
  outline-variant: '#bccac0'
  surface-tint: '#006c4a'
  primary: '#006948'
  on-primary: '#ffffff'
  primary-container: '#00855d'
  on-primary-container: '#f5fff7'
  inverse-primary: '#68dba9'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#0058be'
  on-tertiary: '#ffffff'
  tertiary-container: '#2170e4'
  on-tertiary-container: '#fefcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#85f8c4'
  primary-fixed-dim: '#68dba9'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#005137'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc6ff'
  on-tertiary-fixed: '#001a42'
  on-tertiary-fixed-variant: '#004395'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-numeric:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-md: 1.5rem
  margin: 1rem
  margin-md: 2rem
  margin-lg: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

# Teganya Expense Tracker — Design System & Specification

## 1. Brand Identity & Design Principles

**Teganya** (derived from the Kinyarwanda word meaning *"to plan"*, *"prepare"*, or *"anticipate"*) is a high-clarity expense tracking platform crafted for hybrid money management. It seamlessly unites digital transactions, cash logging, and telecom-based USSD automation (e.g., Mobile Money workflows).

- **Brand Tone:** Lucid, agile, reassuring, unencumbered.
- **Visual Style:** Modern Functional Minimal with tactile card modularity. Pure white card surfaces elevated against cool slate backdrops, sharp typography, and botanical emerald green accents.
- **Key Objectives:** Zero clutter, instantaneous financial legibility, frictionless mobile/keyboard number logging, and glanceable status overviews.

---

## 2. Color Palette & Tokens

### 2.1 Brand Accents & Semantic Colors

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| **Primary (Forest Mint)** | `#006948` / `#059669` | Primary action buttons, positive balance surpluses, validated transaction markers, active navigation tabs. |
| **Primary Container** | `#00855D` / `#ECFDF5` | Soft card headers, selected states, badge fills. |
| **Secondary (Slate Ink)** | `#0F172A` / `#565E74` | Deep contrast headers, primary numeric figures, USSD shell badges. |
| **Secondary Container** | `#DAE2FD` | Low-emphasis secondary chip backgrounds and container fills. |
| **Tertiary (Transfer Blue)** | `#0058BE` / `#3B82F6` | Bank integrations, inter-account transfers, secondary data metrics. |
| **Tertiary Container** | `#2170E4` | Transfer highlights and linked banking cards. |
| **Warning (Amber Glow)** | `#F59E0B` | Unconfirmed cash logging alerts, pending receipts, approaching budget limits. |
| **Error** | `#BA1A1A` | Expense outflow flags, overdue reminders, validation error borders. |
| **Error Container** | `#FFDAD6` | Alert banners and error notification backdrops. |

### 2.2 Surface & Neutral Architecture

| Token Name | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Background / Canvas Root** | `#F8F9FF` / `#F8FAFC` | Main application background and screen backdrop. |
| **Surface Container Lowest** | `#FFFFFF` | Primary elevated cards, data tables, modal dialogs, entry fields. |
| **Surface Container Low** | `#EFF4FF` | Tonal list rows, hover states, subtle card groupings. |
| **Surface Container** | `#E5EEFF` | Nested section containers, sidebars, segmented controllers. |
| **Surface Container High** | `#DCE9FF` | Tab strips, search filters, card borders. |
| **On-Surface** | `#0B1C30` | High-emphasis body text, transaction titles, balance readouts. |
| **On-Surface Variant** | `#3D4A42` / `#64748B` | Secondary descriptions, timestamps, muted labels. |
| **Outline** | `#6D7A72` / `#CBD5E1` | Input field borders, dividing lines, card outlines. |
| **Outline Variant** | `#BCCAC0` / `#E2E8F0` | Subtle hairline dividers, disabled state borders. |

---

## 3. Typography System

The typography pairs **Plus Jakarta Sans** for approachable, geometric legibility with **JetBrains Mono** for zero-error tabular numerical accounting and telecom USSD command strings.

### 3.1 Type Scales & Hierarchy

| Token | Family | Size | Weight | Line Height | Tracking | Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`headline-xl`** | Plus Jakarta Sans | 40px | 700 (Bold) | 48px | -0.02em | Hero balances, page headers (desktop) |
| **`headline-xl-mobile`** | Plus Jakarta Sans | 30px | 700 (Bold) | 36px | -0.02em | Mobile dashboard balance displays |
| **`headline-lg`** | Plus Jakarta Sans | 28px | 700 (Bold) | 36px | -0.015em | Section headings, analytics headers |
| **`headline-md`** | Plus Jakarta Sans | 22px | 600 (SemiBold) | 28px | -0.01em | Card titles, category module headings |
| **`headline-sm`** | Plus Jakarta Sans | 18px | 600 (SemiBold) | 24px | -0.005em | Subsections, modal dialog titles |
| **`body-lg`** | Plus Jakarta Sans | 16px | 400 (Regular) | 24px | 0 | Lead descriptions, transaction descriptions |
| **`body-md`** | Plus Jakarta Sans | 14px | 400 (Regular) | 20px | 0 | Default body text, form field labels |
| **`body-sm`** | Plus Jakarta Sans | 12px | 400 (Regular) | 16px | 0 | Helper text, secondary timestamps |
| **`label-numeric`** | JetBrains Mono | 14px | 500 (Medium) | 20px | -0.01em | Tabular currency amounts, ledger figures |
| **`label-code`** | JetBrains Mono | 13px | 600 (SemiBold) | 18px | 0.02em | USSD strings (e.g. `*182*1*1#`), API codes |
| **`label-caps`** | Plus Jakarta Sans | 11px | 700 (Bold) | 14px | 0.06em | Category chips, status pill tags, upper caps |

---

## 4. Spacing, Grid & Layout

- **Base Rhythmic Grid:** 8px base unit (`0.5rem` steps).
- **Responsive Breakpoints:**
  - **Mobile (< 768px):** Single-column stacked fluid view. Outer canvas margin: `1rem` (`16px`). Feed spacing: `space-md` (`16px`).
  - **Tablet (768px - 1024px):** 8-column layout. Outer margin: `2rem` (`32px`). 2x2 grid for metric cards.
  - **Desktop (> 1024px):** 12-column layout capped at `1280px` max-width. Outer margin: `3rem` (`48px`). 8 columns dedicated to analytics and feeds, 4 columns for quick USSD actions and cash logger.

### Spacing Scale
- `space-xs`: `0.25rem` (4px)
- `space-sm`: `0.5rem` (8px)
- `space-md`: `1rem` (16px)
- `space-lg`: `1.5rem` (24px)
- `space-xl`: `2.5rem` (40px)

---

## 5. Shape, Elevation & Depth

### 5.1 Corner Radii (`rounded`)
- **`rounded-sm`**: `0.25rem` (4px) — micro-badges, checkboxes, small tags.
- **`rounded-DEFAULT`**: `0.5rem` (8px) — form inputs, cards, action buttons, table rows.
- **`rounded-md`**: `0.75rem` (12px) — floating panels, filter trays.
- **`rounded-lg`**: `1rem` (16px) — USSD launcher cards, analytics charts, reminder banners.
- **`rounded-full`**: `9999px` — pills, status chips, primary CTA buttons, profile avatars.

### 5.2 Elevation Levels
- **Level 0 (Canvas Base):** Flat `#F8FAFC`, 0px elevation.
- **Level 1 (Cards & Data Panels):** Background `#FFFFFF`, 1px solid `#E2E8F0`, shadow `0 1px 3px 0 rgba(15, 23, 42, 0.04)`.
- **Level 2 (Interactive USSD Cards & Popovers):** Background `#FFFFFF`, 1px solid `#CBD5E1`, shadow `0 4px 12px -2px rgba(15, 23, 42, 0.08)`.
- **Level 3 (Modals & Quick-Log Dialogs):** Background `#FFFFFF`, 1px solid `#94A3B8`, shadow `0 20px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.04)`.
- **Active Card Hover State:** Border shifts to `#10B981` (Emerald), shadow adds emerald glow: `0 4px 14px -2px rgba(5, 150, 105, 0.15)`.

---

## 6. Key Component Specifications

### 6.1 Action Buttons
- **Primary Action (Log Expense / Save):** Solid `#059669`, white text, pill-shaped (`9999px`), padding `0.75rem 1.5rem`. Hover `#047857`. Focus ring 2px `#10B981`.
- **USSD Quick Trigger Button:** Solid `#0F172A`, white text, embedded monospaced snippet (`label-code`), `rounded-DEFAULT` (8px).
- **Ghost / Utility:** Transparent fill, `#64748B` text, hover background `#F1F5F9`.

### 6.2 Category Tag Badges
- Pill-shaped (`rounded-full`), height `26px`, horizontal padding `0.75rem`.
- Font: `Plus Jakarta Sans`, 11px/12px, weight 700/600.
- **Food & Groceries:** Background `#FEF3C7`, Text `#B45309`.
- **Transport & Commute:** Background `#E0F2FE`, Text `#0369A1`.
- **Utilities & Bills:** Background `#F3E8FF`, Text `#7E22CE`.
- **Cash Outflow:** Background `#F1F5F9`, Text `#334155` with cash icon.

### 6.3 USSD Quick-Action Dialer Cards
- White `#FFFFFF` container with 1px `#E2E8F0` border, `rounded-lg` (16px).
- Features command title, one-click copy/dial button, and command syntax pill (`JetBrains Mono` `#34D399` on `#0F172A` badge).

### 6.4 Smart Reminder Banners (Unlogged Cash)
- Background `#FFFBEB`, 1px border `#FDE68A`, 4px solid left indicator rail in `#F59E0B`.
- Inline quick-entry input field for direct balance adjustment without modal context switching.

### 6.5 Transaction Feed Items
- Horizontal flex row with `space-md` padding, 1px bottom border in `#F1F5F9`.
- Left: Category iconography inside a rounded `#F8FAFC` container.
- Center: Payee / transaction source, date, and category badge.
- Right: Monetary amount in `label-numeric` (`#0F172A` for debits, `#059669` for credits), accompanied by a payment source chip (*Cash*, *M-Money*, *Bank*).

---

## 7. Stitch Project Screens Index

The design system maps directly to the following Stitch screens in project `projects/10889672188487665776`:

1. **Overview Dashboard (Mobile):** `projects/10889672188487665776/screens/f0df9a545a9e47f6b6da18733b21eb73` (390 × 884)
2. **Overview Dashboard (Desktop):** `projects/10889672188487665776/screens/88d6e694a6fa44fa9fc6b6808272fbc4` (2560 × 2832)
3. **Financial Analytics (Desktop):** `projects/10889672188487665776/screens/4725c6d972384c108df4221f9c3efc7f` (2560 × 3662)
4. **USSD Quick Actions (Desktop):** `projects/10889672188487665776/screens/998019ea0ce84294adb11fbace8de6a4` (2560 × 2860)
5. **Expenses & Tags (Desktop):** `projects/10889672188487665776/screens/9153d9a691a74808a77c3be59b544ce1` (2560 × 3132)
