# Financial Freedom Tracker

Production-ready React Native Android app to survive long-term on a **₹33.78 lakh** corpus while tracking daily expenses, budget, investments, and retirement projections.

## Tech Stack

- React Native 0.86 + TypeScript
- React Navigation (Stack + Bottom Tabs)
- Redux Toolkit + AsyncStorage + MMKV
- React Native Paper (Material Design 3)
- React Native Chart Kit
- Formik + Yup
- Reanimated + Gesture Handler
- Notifee (push notifications)
- Offline-first local persistence

## Prerequisites

- Node.js >= 22.11
- JDK 17
- Android Studio with SDK 34+
- Android emulator or physical device

## Installation

```bash
# Navigate to project
cd "FinancialFreedomTracker"

# Install dependencies (already done if cloned)
npm install

# Start Metro bundler
npm start

# Run on Android (separate terminal)
npm run android
```

## Project Structure

```
src/
├── screens/          # Dashboard, Expenses, Budget, Corpus, etc.
├── components/       # Reusable UI (StatCard, AlertCard, etc.)
├── navigation/       # Stack + Tab navigators
├── redux/            # Store + slices
├── services/         # Notifications, export, backup
├── utils/            # Currency, date, calculations, projections
├── database/         # MMKV + AsyncStorage persistence
├── charts/           # Pie, line, bar charts
├── hooks/            # Theme, hydration, daily limit
└── models/           # TypeScript types + sample data
```

## Features

| Feature | Description |
|---------|-------------|
| Dashboard | Corpus, budget cards, 4 charts, daily limit alert |
| Expenses | CRUD, search, filter by date/category |
| Budget | ₹18,000 monthly breakdown with green/red status |
| Corpus | FD, MF, Stocks, Cash, Gold, Debt tracking |
| Investments | Target allocation + rebalancing suggestions |
| Projection | Age 40/50/60/70 corpus + survival score |
| Net Worth | Assets − liabilities with chart |
| Reports | Daily/monthly/yearly export (PDF/Excel/CSV) |
| Settings | Dark/light theme, backup, notifications |

## Default Values

- Starting Corpus: ₹33,78,000
- Daily Limit: ₹500
- Monthly Budget: ₹18,000
- Current Age: 36

## Scripts

```bash
npm start          # Metro bundler
npm run android    # Build & run Android
npm run lint       # ESLint
npm test           # Jest tests
```

## Advanced Features (v1.1)

| Feature | Screen |
|---------|--------|
| AI Financial Advisor | More → AI Advisor |
| WhatsApp Reports | More → WhatsApp |
| Google Drive Backup | Settings |
| CSV Import | More → CSV Import |
| Recurring Expenses | More → Recurring |
| Goal Planner | More → Goals |
| Multiple Accounts | More → Accounts |
| Investment Tracker (CAGR/XIRR) | More → Holdings |
| SWP Planner | More → SWP Planner |
| Analytics Hub (7 charts) | More → Analytics |
| App Lock (PIN + Fingerprint) | Settings → Security |
| PDF Reports (6 types) | More → Reports |

See [BUILD.md](./BUILD.md) for APK/AAB release instructions.
