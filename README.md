# InsightBoard — Sales Analytics Dashboard

A simple, professional full-stack sales analytics dashboard built for a Full Stack Web Development internship project.

## Tech Stack

**Frontend:** React + Vite, JavaScript, CSS Modules, Axios, Recharts, React Icons
**Backend:** Node.js, Express.js

No TypeScript, no CSS frameworks, no Redux, no database, no authentication — kept simple and easy to read.

## Features

- Dashboard data fetched from a real Express API using Axios
- Stat cards: Total Revenue, Total Orders, Average Order Value, Best-Selling Category (with % change vs the previous period)
- Line chart: revenue over time
- Bar chart: sales by category
- Donut chart: category revenue distribution
- Interactive date range filter (Last 7 / 30 / 90 Days, All Time) that updates every stat and chart
- Loading state and a friendly error state with a retry button
- Fully responsive layout — charts use Recharts `ResponsiveContainer` and reflow on tablet/mobile

## Project Structure

```
insightboard/
├── backend/
│   ├── data/salesData.js       # Generates sample sales data
│   ├── routes/dashboard.js     # GET /api/dashboard
│   ├── server.js               # Express app entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/dashboardApi.js       # Axios client
    │   ├── utils/aggregate.js        # Filtering & aggregation helpers
    │   ├── components/               # Navbar, StatCard, DateFilter, ChartCard,
    │   │                              # RevenueChart, CategoryChart, DistributionChart,
    │   │                              # LoadingState, ErrorState, Footer
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## How the data flows

1. The backend generates 120 days of sample sales data (grouped by day + category) once at startup and serves it from `GET /api/dashboard`.
2. The frontend fetches that full dataset once with Axios.
3. When you change the date filter, `src/utils/aggregate.js` filters the raw records down to the selected range and re-computes totals, the revenue timeline, the category breakdown, and the previous-period comparison — all client-side, no extra network requests.

## Getting Started

### 1. Backend

```bash
cd backend
npm install
npm run dev      # starts on http://localhost:5000
```

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev       # starts on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`, so the frontend works out of the box. If you deploy the backend elsewhere, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL` to your backend's URL.

Open **http://localhost:5173** in your browser.

## API

### `GET /api/dashboard`

Returns the raw sales dataset:

```json
{
  "success": true,
  "data": {
    "sales": [
      { "date": "2024-01-01", "category": "Electronics", "revenue": 1820, "orders": 12 }
    ],
    "categories": ["Electronics", "Clothing", "Home & Kitchen", "Sports & Outdoors", "Beauty & Personal Care", "Books"]
  }
}
```

### `GET /api/health`

Simple health check endpoint.
