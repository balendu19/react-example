import React, { Component } from 'react';

class FilterBar extends Component {
  render() {
    const { filter, categories, onChange, total } = this.props;
    const hasActiveFilter = filter.search || filter.category !== 'all' || filter.dateFrom || filter.dateTo;

    return (
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '16px 20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        marginBottom: '16px'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search expenses..."
            value={filter.search}
            onChange={e => onChange({ search: e.target.value })}
            style={inputStyle}
          />
          <select
            value={filter.category}
            onChange={e => onChange({ category: e.target.value })}
            style={selectStyle}
          >
            <option value="all">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            type="date"
            value={filter.dateFrom}
            onChange={e => onChange({ dateFrom: e.target.value })}
            style={selectStyle}
            title="From date"
          />
          <span style={{ color: '#9CA3AF', fontSize: '13px' }}>to</span>
          <input
            type="date"
            value={filter.dateTo}
            onChange={e => onChange({ dateTo: e.target.value })}
            style={selectStyle}
            title="To date"
          />
          <select
            value={`${filter.sortBy}:${filter.sortDir}`}
            onChange={e => {
              const [sortBy, sortDir] = e.target.value.split(':');
              onChange({ sortBy, sortDir });
            }}
            style={selectStyle}
          >
            <option value="date:desc">Date (newest first)</option>
            <option value="date:asc">Date (oldest first)</option>
            <option value="amount:desc">Amount (high → low)</option>
            <option value="amount:asc">Amount (low → high)</option>
            <option value="category:asc">Category (A–Z)</option>
          </select>
          {hasActiveFilter && (
            <button
              onClick={() => onChange({ search: '', category: 'all', dateFrom: '', dateTo: '' })}
              style={{
                backgroundColor: '#FEE2E2',
                color: '#DC2626',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 14px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Clear filters
            </button>
          )}
        </div>
        <p style={{ fontSize: '13px', color: '#6B7280', marginTop: '10px' }}>
          {total === 0 ? 'No expenses match your filters' : `Showing ${total} expense${total !== 1 ? 's' : ''}`}
        </p>
      </div>
    );
  }
}

const inputStyle = {
  border: '1px solid #E5E7EB',
  borderRadius: '8px',
  padding: '8px 12px',
  fontSize: '14px',
  outline: 'none',
  flex: '1',
  minWidth: '160px',
  color: '#374151'
};

const selectStyle = {
  border: '1px solid #E5E7EB',
  borderRadius: '8px',
  padding: '8px 12px',
  fontSize: '14px',
  outline: 'none',
  color: '#374151',
  backgroundColor: 'white'
};

export default FilterBar;
