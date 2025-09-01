// src/pages/user/ProfilePage.jsx
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import api from '../../api/client';
import { normalize } from '../../utils/data';
import './ProfilePage.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const SUCCESS_SPEND_STATUSES = new Set(['SUCCESS']);

/* ──────────────── tiny helper: re-run fetch when tab/window regains focus ──────────────── */
function useRefreshOnFocus(refetch) {
  useEffect(() => {
    if (!refetch) return;
    const onFocus = () => { if (!document.hidden) refetch(); };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [refetch]);
}

/* ───────────────────────────────────────────────────────────────────────────── */
export default function ProfilePage({ user }) {
  /* ── state ── */
  const [currentPoints, setCurrentPoints] = useState(0);
  const [displayUser,   setDisplayUser]   = useState(null);
  const [rewards,       setRewards]       = useState([]);
  const [redemptions,   setRedemptions]   = useState([]);
  const [loading,       setLoading]       = useState(true);

  /* controls */
  const [metric, setMetric] = useState('compare'); // 'earned' | 'spent' | 'net' | 'compare'
  const [range,  setRange]  = useState('30d');     // '7d' | '30d' | 'year'

  /* ── data fetch ── */
  const load = useCallback(async () => {
    if (!user?.id) return;
    try {
      const userRes = await api.get('/users', { params: { id: user.id } });
      const list = normalize(userRes.data);
      if (list.length) setDisplayUser(list[0]);

      // FIX #1: Corrected API paths
      const [rewardsRes, redemptionsRes] = await Promise.all([
        api.get(`/rewards/user/${user.id}`),
        api.get(`/redemptions/user/${user.id}`),
      ]);

      setRewards(Array.isArray(rewardsRes.data)     ? rewardsRes.data     : rewardsRes.data?.content     || []);
      setRedemptions(Array.isArray(redemptionsRes.data) ? redemptionsRes.data : redemptionsRes.data?.content || []);
    } catch (e) {
      console.error('Failed to load profile data:', e);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  /* first load + refetch on focus */
  useEffect(() => { load(); }, [load]);
  useRefreshOnFocus(load);

  /* ── current balance ── */
  useEffect(() => {
    if (loading) return;
    const earned = rewards.reduce((s, r) => s + (Number(r.points) || 0), 0);
    const spent  = redemptions
      .filter(r => SUCCESS_SPEND_STATUSES.has((r.status || '').toUpperCase()))
      .reduce((s, r) => s + (Number(r.pointsSpent) || 0), 0);
    setCurrentPoints(Math.max(0, earned - spent));
  }, [loading, rewards, redemptions]);

  /* ===== chart helpers (unchanged) ===== */
  const fmtPts = (v) => {
    const n = Number(v) || 0;
    if (Math.abs(n) >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
    if (Math.abs(n) >= 1_000)     return (n / 1_000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k';
    return String(n);
  };

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const toYMD = (d) => { const dt = new Date(d); return isNaN(dt) ? null : dt.toISOString().slice(0,10); };
  const isWithinNDays = (dateStr, n) => { const dt = new Date(dateStr); if (isNaN(dt)) return false; return (new Date() - dt)/(1000*60*60*24) < n; };

  const makeDailyBuckets = (days) => {
    const labels = [...Array(days)].map((_, i) => {
      const d = new Date(); d.setDate(d.getDate() - (days - 1 - i));
      return d.toISOString().slice(0,10);
    });
    const earnedMap = {}, spentMap = {};
    rewards.forEach(r => {
      const k = toYMD(r.earnedAt || r.earned_at);
      if (!k || !isWithinNDays(k, days)) return;
      earnedMap[k] = (earnedMap[k] || 0) + Number(r.points || 0);
    });
    redemptions.forEach(r => {
      const k = toYMD(r.redeemedAt || r.redeemed_at);
      if (!k || !isWithinNDays(k, days)) return;
      if (SUCCESS_SPEND_STATUSES.has((r.status || '').toUpperCase())) {
        spentMap[k] = (spentMap[k] || 0) + Number(r.pointsSpent || 0);
      }
    });
    const earned = labels.map(d => earnedMap[d] || 0);
    const spent  = labels.map(d => spentMap[d]  || 0);
    return { labels: labels.map(d => d.slice(5)), earned, spent, net: earned.map((v,i)=>v-spent[i]) };
  };

  const makeMonthlyBuckets = () => {
    const year = new Date().getFullYear();
    const e = Array(12).fill(0), s = Array(12).fill(0);

    rewards.forEach(r => {
      const dt = new Date(r.earnedAt || r.earned_at);
      if (isNaN(dt) || dt.getFullYear() !== year) return;
      e[dt.getMonth()] += Number(r.points || 0);
    });
    redemptions.forEach(r => {
      const dt = new Date(r.redeemedAt || r.redeemed_at);
      if (isNaN(dt) || dt.getFullYear() !== year) return;
      if (SUCCESS_SPEND_STATUSES.has((r.status || '').toUpperCase())) {
        s[dt.getMonth()] += Number(r.pointsSpent || 0);
      }
    });
    return { labels: monthNames, earned: e, spent: s, net: e.map((v,i)=>v-s[i]) };
  };

  const series = useMemo(() => {
    if (range === '7d')  return makeDailyBuckets(7);
    if (range === '30d') return makeDailyBuckets(30);
    return makeMonthlyBuckets();
  }, [rewards, redemptions, range]);

  const datasets = useMemo(() => {
    const arr = [];
    const add = (label, data, rgb) => arr.push({
      label, data,
      backgroundColor: `rgba(${rgb},0.7)`, // FIX #2: Corrected template literal
      borderColor:     `rgba(${rgb},1)`,   // FIX #2: Corrected template literal
      borderWidth: 1, barThickness: 'flex', maxBarThickness: 24,
      categoryPercentage: 0.7, barPercentage: 0.9
    });
    if (metric === 'earned') add('Earned', series.earned, '34,197,94');
    else if (metric === 'spent') add('Spent', series.spent, '239,68,68');
    else if (metric === 'net') add('Net', series.net, '168,85,247');
    else { add('Earned', series.earned, '34,197,94'); add('Spent', series.spent, '239,68,68'); }
    return arr;
  }, [metric, series]);

  const maxData = Math.max(...datasets.flatMap(d => d.data), 0);
  const yMax    = Math.max(1000, Math.ceil(maxData / 100) * 100);

  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true,
        text: metric === 'compare'
          ? (range === 'year' ? 'Monthly Earned vs Spent' : 'Earned vs Spent')
          : `${metric[0].toUpperCase()+metric.slice(1)} Points`
      },
      tooltip: { callbacks: { label: (ctx)=>`${ctx.dataset.label}: ${fmtPts(ctx.parsed.y)} pts`} }
    },
    scales: {
      x: { grid: { color: 'rgba(0,0,0,0.06)' } },
      y: {
        beginAtZero: true, suggestedMax: yMax,
        ticks: { stepSize: yMax <= 1000 ? 100 : 200, callback: (v)=>fmtPts(v) },
        grid: { color: 'rgba(0,0,0,0.08)' }
      }
    }
  };

  const chartData = { labels: series.labels, datasets };

  /* ── render ── */
  return (
    <div className="profile-page">
      <h1>View Your Activity</h1>

      <div className="points-summary">
        <div className="points-label">Your Current Balance</div>
        <div className="points-total">
          {loading ? 'Loading...' : currentPoints.toLocaleString()} pts
        </div>
      </div>

      <div className="chart-controls">
        <div className="control">
          <label htmlFor="metric">What to plot</label>
          <select id="metric" value={metric} onChange={(e)=>setMetric(e.target.value)}>
            <option value="compare">Earned vs Spent</option>
            <option value="earned">Earned only</option>
            <option value="spent">Spent only</option>
            <option value="net">Net (Earned - Spent)</option>
          </select>
        </div>

        <div className="control">
          <label htmlFor="range">Time range</label>
          <select id="range" value={range} onChange={(e)=>setRange(e.target.value)}>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="year">This year (by month)</option>
          </select>
        </div>
      </div>

      <div className="chart-container" style={{ minHeight: 500 }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}