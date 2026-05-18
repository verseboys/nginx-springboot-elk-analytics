# web-ui

React + Vite + TypeScript frontend implementation based on `a-doc/ui/01.pen`.

## What is implemented

- Login page (account, password, captcha, login button)
- Operations dashboard layout
- KPI cards: DAU, total connections, today connections
- Second KPI row: peak QPS, error rate, online users
- Top API list panel
- Bottom-right app selector bar (`all` by default)
- App picker popup interaction
- Bottom-right avatar + nickname

## Run

```bash
cd web-ui
npm install
npm run dev
```

Open `http://localhost:5173`.

## Backend integration (optional)

Current version uses mock values in `src/App.tsx`.

You can replace mock values with requests to `spring-es` endpoints:

- `/api/metrics/overview`
- `/api/metrics/qps-trend`
- `/api/metrics/top-apis`

