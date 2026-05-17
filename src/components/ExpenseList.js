import React from 'react';
import ExpenseItem from './ExpenseItem';
import { CURRENCY } from '../constants';

function formatINR(amount) {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    maximumFractionDigits: 0
  }).format(amount);
}

function exportCSV(expenses) {
  const headers = ['Date', 'Category', 'Description', 'Amount (INR)', 'Notes'];
  const rows = expenses.map(e => [
    e.date,
    e.category,
    `"${e.description.replace(/"/g, '""')}"`,
    Number(e.amount).toFixed(2),
    `"${(e.notes || '').replace(/"/g, '""')}"`
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'business-expenses.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '56px 24px',
        textAlign: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
      }}>
        <span role="img" aria-label="briefcase" style={{ fontSize: '52px', display: 'block', marginBottom: '16px' }}>💼</span>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
          No expenses found
        </h3>
        <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
          Click "Add Expense" to record your first business expense.
        </p>
      </div>
    );
  }

  const total = expenses.reduce((s, e) => s + Number(e.amount), 0);

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      overflow: 'hidden'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 20px',
        borderBottom: '1px solid #F3F4F6'
      }}>
        <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1E3A5F' }}>
          Expense Records
        </h3>
        <button
          onClick={() => exportCSV(expenses)}
          style={{
            backgroundColor: '#F0FDF4',
            color: '#16A34A',
            border: '1px solid #BBF7D0',
            borderRadius: '7px',
            padding: '6px 14px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Export CSV
        </button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
              <th style={th}>Date</th>
              <th style={th}>Category</th>
              <th style={th}>Description</th>
              <th style={th}>Notes</th>
              <th style={{ ...th, textAlign: 'right' }}>Amount</th>
              <th style={{ ...th, textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(expense => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
          <tfoot>
            <tr style={{ borderTop: '2px solid #E5E7EB', backgroundColor: '#F9FAFB' }}>
              <td colSpan="4" style={{ padding: '14px 16px', fontWeight: '700', color: '#1E3A5F', fontSize: '14px' }}>
                Total — {expenses.length} item{expenses.length !== 1 ? 's' : ''}
              </td>
              <td style={{ padding: '14px 16px', textAlign: 'right', fontWeight: '800', fontSize: '16px', color: '#1E3A5F' }}>
                {formatINR(total)}
              </td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

const th = {
  padding: '12px 16px',
  textAlign: 'left',
  fontSize: '11px',
  fontWeight: '700',
  color: '#6B7280',
  textTransform: 'uppercase',
  letterSpacing: '0.06em'
};

export default ExpenseList;
