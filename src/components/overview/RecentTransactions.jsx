import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { Trash2, ArrowUpRight } from 'lucide-react';

const METHOD_LABELS = {
  momo: 'MoMo',
  cash: 'Cash',
  bank: 'Bank'
};

export default function RecentTransactions() {
  const { transactions, categories, setActiveTab, deleteTransaction } = useExpense();

  const getCategoryMeta = (catId) => {
    return (
      categories.find((c) => c.id === catId) || {
        label: 'General',
        icon: 'receipt',
        bgClass: 'bg-slate-100 text-slate-700'
      }
    );
  };

  return (
    <section className="bg-white rounded-2xl border border-border-hairline p-5 sm:p-6 shadow-card space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-text-main font-sans">
          Recent Transactions
        </h2>
        <button
          onClick={() => setActiveTab('expenses')}
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>View all ({transactions.length})</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {transactions.length === 0 ? (
        <p className="text-sm text-text-muted py-6 text-center">
          No transactions yet. Click <span className="font-semibold text-text-main">Add</span> to log income or an expense.
        </p>
      ) : (
        <div className="divide-y divide-slate-100">
          {transactions.slice(0, 6).map((tx) => {
            const cat = getCategoryMeta(tx.category);
            const isIncome = tx.type === 'income';
            const methodLabel = METHOD_LABELS[tx.paymentMethod];

            return (
              <div
                key={tx.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${cat.bgClass}`}
                  >
                    <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-text-main truncate">
                      {tx.title}
                    </h4>
                    <p className="text-xs text-text-muted mt-0.5 truncate">
                      {methodLabel && <span>{methodLabel} &bull; </span>}
                      <span>{tx.date}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-mono-numbers text-sm font-bold ${
                      isIncome ? 'text-emerald-700' : 'text-slate-900'
                    }`}
                  >
                    {isIncome ? '' : '-'}
                    {Number(tx.amount).toLocaleString()} RWF
                  </span>

                  <button
                    onClick={() => deleteTransaction(tx.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                    title="Delete transaction"
                    aria-label="Delete transaction"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
