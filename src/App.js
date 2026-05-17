import React, { Component } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import FilterBar from './components/FilterBar';
import ExpenseList from './components/ExpenseList';
import ExpenseForm from './components/ExpenseForm';
import { CATEGORIES } from './constants';

const STORAGE_KEY = 'biz_expenses_v1';

function generateId() {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

class App extends Component {
  constructor(props) {
    super(props);
    let expenses = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) expenses = JSON.parse(saved);
    } catch (e) {}

    this.state = {
      expenses,
      filter: {
        category: 'all',
        search: '',
        dateFrom: '',
        dateTo: '',
        sortBy: 'date',
        sortDir: 'desc'
      },
      showForm: false,
      editingExpense: null
    };
  }

  persist(expenses) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (e) {}
  }

  handleAddExpense = () => {
    this.setState({ showForm: true, editingExpense: null });
  };

  handleEditExpense = (expense) => {
    this.setState({ showForm: true, editingExpense: expense });
  };

  handleDeleteExpense = (id) => {
    const expenses = this.state.expenses.filter(e => e.id !== id);
    this.persist(expenses);
    this.setState({ expenses });
  };

  handleFormSubmit = (data) => {
    let expenses;
    if (data.id) {
      expenses = this.state.expenses.map(e => e.id === data.id ? data : e);
    } else {
      expenses = [{ ...data, id: generateId() }, ...this.state.expenses];
    }
    this.persist(expenses);
    this.setState({ expenses, showForm: false, editingExpense: null });
  };

  handleFormCancel = () => {
    this.setState({ showForm: false, editingExpense: null });
  };

  handleFilterChange = (changes) => {
    this.setState(prev => ({ filter: { ...prev.filter, ...changes } }));
  };

  getFilteredExpenses() {
    const { expenses, filter } = this.state;
    let result = expenses.slice();

    if (filter.category !== 'all') {
      result = result.filter(e => e.category === filter.category);
    }
    if (filter.search.trim()) {
      const q = filter.search.toLowerCase();
      result = result.filter(e =>
        e.description.toLowerCase().includes(q) ||
        (e.notes || '').toLowerCase().includes(q)
      );
    }
    if (filter.dateFrom) {
      result = result.filter(e => e.date >= filter.dateFrom);
    }
    if (filter.dateTo) {
      result = result.filter(e => e.date <= filter.dateTo);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (filter.sortBy === 'date') cmp = a.date.localeCompare(b.date);
      else if (filter.sortBy === 'amount') cmp = a.amount - b.amount;
      else if (filter.sortBy === 'category') cmp = a.category.localeCompare(b.category);
      else if (filter.sortBy === 'description') cmp = a.description.localeCompare(b.description);
      return filter.sortDir === 'desc' ? -cmp : cmp;
    });

    return result;
  }

  render() {
    const { showForm, editingExpense, expenses, filter } = this.state;
    const filtered = this.getFilteredExpenses();

    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#F3F4F6' }}>
        <Header onAdd={this.handleAddExpense} />
        <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' }}>
          <Dashboard expenses={expenses} />
          <FilterBar
            filter={filter}
            categories={CATEGORIES}
            onChange={this.handleFilterChange}
            total={filtered.length}
          />
          <ExpenseList
            expenses={filtered}
            onEdit={this.handleEditExpense}
            onDelete={this.handleDeleteExpense}
          />
        </main>
        {showForm && (
          <ExpenseForm
            expense={editingExpense}
            categories={CATEGORIES}
            onSubmit={this.handleFormSubmit}
            onCancel={this.handleFormCancel}
          />
        )}
      </div>
    );
  }
}

export default App;
