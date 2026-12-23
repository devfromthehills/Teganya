import React, { useState, useMemo } from 'react';
import { useExpense } from '../../context/ExpenseContext';
import {
  Search,
  Filter,
  Download,
  Trash2,
  Plus,
  Smartphone,
  Wallet,
  Building2
} from 'lucide-react';

export default function ExpensesList() {
  const {
    transactions,
    categories,
    deleteTransaction,
    openCashModal
  } = useExpense();

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedMethod, setSelectedMethod] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all', 'expense', 'income'

  // Filtered transactions
  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      // Search match
      const s = search.toLowerCase();
      const matchesSearch =
        tx.title.toLowerCase().includes(s) ||
        (tx.note && tx.note.toLowerCase().includes(s)) ||
        (tx.ussdCode && tx.ussdCode.includes(s));

      // Category match
      const matchesCat = selectedCat === 'all' || tx.category === selectedCat;

      // Method match
      const matchesMethod = selectedMethod === 'all' || tx.paymentMethod === selectedMethod;

      // Type match
      const matchesType = typeFilter === 'all' || tx.type === typeFilter;

      return matchesSearch && matchesCat && matchesMethod && matchesType;
    });
  }, [transactions, search, selectedCat, selectedMethod, typeFilter]);

  const getCategoryMeta = (catId) => {
    return (
      categories.find((c) => c.id === catId) || {
        label: 'General',
        icon: 'receipt',
        bgClass: 'bg-slate-100 text-slate-700'
      }
    );
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Date', 'Title', 'Category', 'Amount (RWF)', 'Type', 'Method', 'Note'];
    const rows = filtered.map((t) => [
      t.id,
      t.date,
      `"${t.title.replace(/"/g, '""')}"`,
      t.category,
      t.amount,
      t.type,
      t.paymentMethod,
      `"${(t.note || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `teganya_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-main font-sans">
            Transactions &amp; Tag Registry
          </h1>
          <p className="text-sm text-text-muted">
            Detailed ledger of cash receipts, mobile money checkouts, and recurring utility tags.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-border-hairline text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-sm transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => openCashModal()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-semibold shadow-glow transition"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Transaction</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-border-hairline shadow-card space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions by title, note, or USSD code..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-primary focus:bg-white transition"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedCat('all')}
            className={`px-3 py-1.5 rounded-full font-semibold shrink-0 transition ${
              selectedCat === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id)}
              className={`px-3 py-1.5 rounded-full font-semibold shrink-0 transition flex items-center gap-1.5 ${
                selectedCat === c.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span className="material-symbols-outlined text-sm">{c.icon}</span>
              <span>{c.label}</span>
            </button>
          ))}
        </div>

        {/* Method & Type Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          {/* Payment Method Pills */}
          <div className="flex items-center gap-2">
            <span className="text-text-muted font-medium">Channel:</span>
            {[
              { id: 'all', label: 'All' },
              { id: 'momo', label: 'MoMo', icon: Smartphone },
              { id: 'cash', label: 'Cash', icon: Wallet },
              { id: 'bank', label: 'Bank', icon: Building2 }
            ].map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id)}
                  className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition ${
                    selectedMethod === m.id
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          <span className="text-text-muted font-mono">
            Showing {filtered.length} of {transactions.length} records
          </span>
        </div>
      </div>

      {/* Transactions Table / List */}
      <div className="bg-white rounded-2xl border border-border-hairline shadow-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-text-main">No transactions found</h3>
            <p className="text-xs text-text-muted max-w-sm mx-auto">
              No matching records found for "{search}". Try resetting your category or payment method filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((tx) => {
              const cat = getCategoryMeta(tx.category);
              const isIncome = tx.type === 'income';

              return (
                <div
                  key={tx.id}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${cat.bgClass}`}
                    >
                      <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm sm:text-base font-bold text-text-main">
                          {tx.title}
                        </h4>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                          {tx.paymentMethod}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted mt-0.5 line-clamp-1">
                        {tx.date} {tx.time && `• ${tx.time}`} {tx.note && `• ${tx.note}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div
                        className={`font-mono-numbers text-base sm:text-lg font-bold ${
                          isIncome ? 'text-emerald-700' : 'text-slate-900'
                        }`}
                      >
                        {isIncome ? '' : '-'}
                        {Number(tx.amount).toLocaleString()} RWF
                      </div>
                      {tx.ussdCode && (
                        <span className="font-mono text-[11px] text-slate-400 block truncate max-w-[140px]">
                          {tx.ussdCode}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => deleteTransaction(tx.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
