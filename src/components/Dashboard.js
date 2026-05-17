import React, { Component } from 'react';
import { CATEGORY_COLORS, CURRENCY } from '../constants';

function formatINR(amount) {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    maximumFractionDigits: 0
  }).format(amount);
}

function getMonthKey(dateStr) {
  return dateStr.substr(0, 7);
}

function getCurrentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function getLastMonthKey() {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function SummaryCard({ label, value, sub, color, icon }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      borderTop: `4px solid ${color}`,
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <p style={{ fontSize: '12px', color: '#6B7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </p>
        <span style={{ fontSize: '22px' }}>{icon}</span>
      </div>
      <p style={{ fontSize: '26px', fontWeight: '800', color: '#111827', letterSpacing: '-0.02em' }}>{value}</p>
      {sub && <p style={{ fontSize: '12px', color: '#9CA3AF' }}>{sub}</p>}
    </div>
  );
}

class Dashboard extends Component {
  render() {
    const { expenses } = this.props;
    const thisMonthKey = getCurrentMonthKey();
    const lastMonthKey = getLastMonthKey();

    const thisMonthExpenses = expenses.filter(e => getMonthKey(e.date) === thisMonthKey);
    const lastMonthExpenses = expenses.filter(e => getMonthKey(e.date) === lastMonthKey);

    const total = expenses.reduce((s, e) => s + Number(e.amount), 0);
    const thisMonthTotal = thisMonthExpenses.reduce((s, e) => s + Number(e.amount), 0);
    const lastMonthTotal = lastMonthExpenses.reduce((s, e) => s + Number(e.amount), 0);
    const avg = expenses.length ? total / expenses.length : 0;

    const monthDiff = lastMonthTotal > 0
      ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal * 100).toFixed(1)
      : null;

    const monthName = new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' });

    const byCat = {};
    expenses.forEach(e => {
      byCat[e.category] = (byCat[e.category] || 0) + Number(e.amount);
    });
    const topCats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);

    return (
      <div style={{ marginBottom: '24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '16px',
          marginBottom: '20px'
        }}>
          <SummaryCard
            label="Total All Time"
            value={formatINR(total)}
            sub={`${expenses.length} transaction${expenses.length !== 1 ? 's' : ''}`}
            color="#1E3A5F"
            icon="📊"
          />
          <SummaryCard
            label={monthName}
            value={formatINR(thisMonthTotal)}
            sub={monthDiff !== null
              ? `${monthDiff > 0 ? '▲' : '▼'} ${Math.abs(monthDiff)}% vs last month`
              : `${thisMonthExpenses.length} transaction${thisMonthExpenses.length !== 1 ? 's' : ''}`}
            color="#3B82F6"
            icon="📅"
          />
          <SummaryCard
            label="Average per Expense"
            value={formatINR(avg)}
            sub="across all transactions"
            color="#10B981"
            icon="📈"
          />
        </div>

        {topCats.length > 0 && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '20px 24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1E3A5F', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Spending by Category
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {topCats.map(([cat, amount]) => {
                const pct = total > 0 ? (amount / total * 100) : 0;
                const color = CATEGORY_COLORS[cat] || '#6B7280';
                const catTxns = expenses.filter(e => e.category === cat).length;
                return (
                  <div key={cat}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: color }} />
                        <span style={{ fontSize: '14px', color: '#374151', fontWeight: '500' }}>{cat}</span>
                        <span style={{ fontSize: '12px', color: '#9CA3AF' }}>({catTxns} txn{catTxns !== 1 ? 's' : ''})</span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: '#111827' }}>
                          {formatINR(amount)}
                        </span>
                        <span style={{ fontSize: '12px', color: '#9CA3AF', marginLeft: '6px' }}>
                          {pct.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div style={{ backgroundColor: '#F3F4F6', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                      <div style={{
                        backgroundColor: color,
                        width: `${pct}%`,
                        height: '100%',
                        borderRadius: '4px'
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default Dashboard;
