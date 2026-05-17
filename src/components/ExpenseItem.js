import React, { Component } from 'react';
import { CATEGORY_COLORS, CURRENCY } from '../constants';

function formatINR(amount) {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    maximumFractionDigits: 0
  }).format(amount);
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  const date = new Date(parseInt(y, 10), parseInt(m, 10) - 1, parseInt(d, 10));
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

class ExpenseItem extends Component {
  constructor(props) {
    super(props);
    this.state = { confirmDelete: false };
  }

  render() {
    const { expense, onEdit, onDelete } = this.props;
    const { confirmDelete } = this.state;
    const color = CATEGORY_COLORS[expense.category] || '#6B7280';

    return (
      <tr style={{ borderBottom: '1px solid #F3F4F6' }}>
        <td style={td}>
          <span style={{ fontSize: '13px', color: '#6B7280', whiteSpace: 'nowrap' }}>
            {formatDate(expense.date)}
          </span>
        </td>
        <td style={td}>
          <span style={{
            display: 'inline-block',
            backgroundColor: color + '18',
            color: color,
            borderRadius: '20px',
            padding: '3px 10px',
            fontSize: '12px',
            fontWeight: '600',
            whiteSpace: 'nowrap',
            border: `1px solid ${color}30`
          }}>
            {expense.category}
          </span>
        </td>
        <td style={td}>
          <span style={{ fontWeight: '500', color: '#111827' }}>{expense.description}</span>
        </td>
        <td style={td}>
          <span style={{ color: '#9CA3AF', fontSize: '13px' }}>{expense.notes || '—'}</span>
        </td>
        <td style={{ ...td, textAlign: 'right', fontWeight: '700', color: '#1E3A5F', fontSize: '15px', whiteSpace: 'nowrap' }}>
          {formatINR(expense.amount)}
        </td>
        <td style={{ ...td, textAlign: 'center' }}>
          {confirmDelete ? (
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
              <button onClick={() => onDelete(expense.id)} style={dangerBtn}>Confirm</button>
              <button onClick={() => this.setState({ confirmDelete: false })} style={cancelBtn}>Cancel</button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
              <button onClick={() => onEdit(expense)} style={editBtn}>Edit</button>
              <button onClick={() => this.setState({ confirmDelete: true })} style={deleteBtn}>Delete</button>
            </div>
          )}
        </td>
      </tr>
    );
  }
}

const td = { padding: '14px 16px', fontSize: '14px', color: '#374151' };

const editBtn = {
  backgroundColor: '#EEF2FF', color: '#4F46E5',
  border: 'none', borderRadius: '6px',
  padding: '5px 12px', fontSize: '12px', fontWeight: '600', cursor: 'pointer'
};
const deleteBtn = {
  backgroundColor: '#FEF2F2', color: '#DC2626',
  border: 'none', borderRadius: '6px',
  padding: '5px 12px', fontSize: '12px', fontWeight: '600', cursor: 'pointer'
};
const dangerBtn = {
  backgroundColor: '#DC2626', color: 'white',
  border: 'none', borderRadius: '6px',
  padding: '5px 12px', fontSize: '12px', fontWeight: '600', cursor: 'pointer'
};
const cancelBtn = {
  backgroundColor: '#F3F4F6', color: '#374151',
  border: 'none', borderRadius: '6px',
  padding: '5px 12px', fontSize: '12px', fontWeight: '600', cursor: 'pointer'
};

export default ExpenseItem;
