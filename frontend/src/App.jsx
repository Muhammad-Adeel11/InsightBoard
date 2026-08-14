import { useCallback, useEffect, useMemo, useState } from 'react';
import { FiDollarSign, FiShoppingCart, FiTrendingUp, FiAward } from 'react-icons/fi';

import Navbar from './components/Navbar.jsx';
import DateFilter from './components/DateFilter.jsx';
import StatCard from './components/StatCard.jsx';
import ChartCard from './components/ChartCard.jsx';
import RevenueChart from './components/RevenueChart.jsx';
import CategoryChart from './components/CategoryChart.jsx';
import DistributionChart from './components/DistributionChart.jsx';
import LoadingState from './components/LoadingState.jsx';
import ErrorState from './components/ErrorState.jsx';
import Footer from './components/Footer.jsx';

import { fetchDashboardData } from './api/dashboardApi.js';
import { buildDashboardStats, percentChange, formatCurrency, formatNumber } from './utils/aggregate.js';

import styles from './App.module.css';

function App() {
  const [sales, setSales] = useState([]);
  const [filter, setFilter] = useState(30);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const loadDashboard = useCallback(async () => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const data = await fetchDashboardData();
      setSales(data.sales || []);
      setStatus('success');
    } catch (error) {
      setErrorMessage(error.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const stats = useMemo(() => {
    if (!sales.length) return null;
    return buildDashboardStats(sales, filter);
  }, [sales, filter]);

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Sales Analytics Dashboard</h1>
            <p className={styles.subtitle}>Track revenue, orders, and category performance at a glance.</p>
          </div>
          <DateFilter value={filter} onChange={setFilter} />
        </div>

        {status === 'loading' && <LoadingState />}
        {status === 'error' && <ErrorState message={errorMessage} onRetry={loadDashboard} />}

        {status === 'success' && stats && (
          <>
            <section className={styles.statsGrid}>
              <StatCard
                icon={FiDollarSign}
                label="Total Revenue"
                value={formatCurrency(stats.current.totalRevenue)}
                change={percentChange(stats.current.totalRevenue, stats.previous?.totalRevenue)}
                accent="primary"
              />
              <StatCard
                icon={FiShoppingCart}
                label="Total Orders"
                value={formatNumber(stats.current.totalOrders)}
                change={percentChange(stats.current.totalOrders, stats.previous?.totalOrders)}
                accent="secondary"
              />
              <StatCard
                icon={FiTrendingUp}
                label="Average Order Value"
                value={formatCurrency(stats.current.avgOrderValue)}
                change={percentChange(stats.current.avgOrderValue, stats.previous?.avgOrderValue)}
                accent="success"
              />
              <StatCard
                icon={FiAward}
                label="Best-Selling Category"
                value={stats.current.bestCategory}
                accent="warning"
              />
            </section>

            <section className={styles.revenueRow}>
              <ChartCard title="Revenue Over Time" subtitle="Daily revenue for the selected period" height={320}>
                <RevenueChart data={stats.current.revenueOverTime} />
              </ChartCard>
            </section>

            <section className={styles.splitRow}>
              <ChartCard title="Sales by Category" subtitle="Revenue generated per category" height={320}>
                <CategoryChart data={stats.current.categoryBreakdown} />
              </ChartCard>
              <ChartCard title="Category Distribution" subtitle="Share of total revenue" height={320}>
                <DistributionChart data={stats.current.distribution} />
              </ChartCard>
            </section>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
