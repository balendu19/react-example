import React, { Component } from 'react';

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

class ExpenseForm extends Component {
  constructor(props) {
    super(props);
    const { expense, categories } = props;
    this.state = {
      description: expense ? expense.description : '',
      amount: expense ? String(expense.amount) : '',
      category: expense ? expense.category : categories[0],
      date: expense ? expense.date : localToday(),
      notes: expense ? (expense.notes || '') : '',
      errors: {}
    };
  }

  validate() {
    const { description, amount, category, date } = this.state;
    const errors = {};
    if (!description.trim()) errors.description = 'Description is required';
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      errors.amount = 'Enter a valid positive amount';
    }
    if (!category) errors.category = 'Category is required';
    if (!date) errors.date = 'Date is required';
    return errors;
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }
    const { expense } = this.props;
    this.props.onSubmit({
      id: expense ? expense.id : null,
      description: this.state.description.trim(),
      amount: Number(this.state.amount),
      category: this.state.category,
      date: this.state.date,
      notes: this.state.notes.trim()
    });
  };

  handleChange = (field) => (e) => {
    this.setState({
      [field]: e.target.value,
      errors: { ...this.state.errors, [field]: undefined }
    });
  };

  render() {
    const { onCancel, expense, categories } = this.props;
    const { description, amount, category, date, notes, errors } = this.state;
    const isEditing = Boolean(expense);

    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.55)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '16px'
        }}
        onClick={e => { if (e.target === e.currentTarget) onCancel(); }}
      >
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '500px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.25)',
          overflow: 'hidden'
        }}>
          <div style={{
            backgroundColor: '#1E3A5F',
            color: 'white',
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h2 style={{ fontSize: '17px', fontWeight: '700' }}>
              {isEditing ? 'Edit Expense' : 'Add New Expense'}
            </h2>
            <button
              onClick={onCancel}
              style={{
                background: 'rgba(255,255,255,0.15)',
                border: 'none',
                color: 'white',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                fontSize: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                lineHeight: '1'
              }}
            >
              ×
            </button>
          </div>

          <form onSubmit={this.handleSubmit} style={{ padding: '24px' }}>
            <Field label="Description" error={errors.description} required>
              <input
                type="text"
                value={description}
                onChange={this.handleChange('description')}
                placeholder="e.g. Client lunch, Flight to Mumbai"
                style={fieldInput(errors.description)}
                autoFocus
              />
            </Field>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Field label="Amount (₹)" error={errors.amount} required>
                <input
                  type="number"
                  value={amount}
                  onChange={this.handleChange('amount')}
                  placeholder="0"
                  step="1"
                  min="0"
                  style={fieldInput(errors.amount)}
                />
              </Field>
              <Field label="Date" error={errors.date} required>
                <input
                  type="date"
                  value={date}
                  onChange={this.handleChange('date')}
                  style={fieldInput(errors.date)}
                />
              </Field>
            </div>

            <Field label="Category" error={errors.category} required>
              <select
                value={category}
                onChange={this.handleChange('category')}
                style={{ ...fieldInput(errors.category), backgroundColor: 'white' }}
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>

            <Field label="Notes (optional)">
              <textarea
                value={notes}
                onChange={this.handleChange('notes')}
                placeholder="Receipt details, project code, client name..."
                rows={3}
                style={{ ...fieldInput(), resize: 'vertical' }}
              />
            </Field>

            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={onCancel}
                style={{
                  flex: 1,
                  padding: '12px',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  color: '#374151',
                  fontSize: '15px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  flex: 2,
                  padding: '12px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: '#1E3A5F',
                  color: 'white',
                  fontSize: '15px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                {isEditing ? 'Save Changes' : 'Add Expense'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
}

function Field({ label, error, required, children }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
        {label}
        {required && <span style={{ color: '#EF4444', marginLeft: '2px' }}>*</span>}
      </label>
      {children}
      {error && <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px' }}>{error}</p>}
    </div>
  );
}

function fieldInput(error) {
  return {
    width: '100%',
    border: `1px solid ${error ? '#EF4444' : '#E5E7EB'}`,
    borderRadius: '8px',
    padding: '10px 12px',
    fontSize: '14px',
    outline: 'none',
    color: '#111827',
    boxSizing: 'border-box'
  };
}

export default ExpenseForm;
