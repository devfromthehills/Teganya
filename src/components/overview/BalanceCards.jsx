import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { Smartphone, Wallet, Building2 } from 'lucide-react';

export default function BalanceCards() {
  const { balances, openBalanceModal } = useExpense();

  const formatRWF = (num) => {
    return new Intl.NumberFormat('en-RW').format(num) + ' RWF';
  };

  const accounts = [
    { label: 'MoMo Wallet', value: balances.momo, icon: Smartphone, color: 'text-amber-700 bg-amber-50' },
    { label: 'Physical Cash', value: balances.cash, icon: Wallet, color: 'text-emerald-700 bg-emerald-50' },
    { label: 'Bank Accounts', value: balances.bank, icon: Building2, color: 'text-sky-700 bg-sky-50' }
  ];

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight text-text-main font-sans">
        Overview
      </h1>

      <div className="bg-white rounded-2xl border border-border-hairline shadow-card overflow-hidden">
        {/* Total Balance Hero */}
        <div className="p-6 sm:p-7 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Total Net Balance
            </p>
            <p className={`font-mono-numbers text-3xl sm:text-4xl font-bold tracking-tight mt-1.5 ${
              balances.total < 0 ? 'text-rose-600' : 'text-text-main'
            }`}>
              {formatRWF(balances.total)}
            </p>
          </div>
          <button
            type="button"
            onClick={openBalanceModal}
            className="text-xs font-semibold text-text-muted hover:text-primary px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition shrink-0"
          >
            Edit balances
          </button>
        </div>

        {/* Account Breakdown Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {accounts.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="p-5 flex items-center gap-3.5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-text-muted">{label}</p>
                <p className={`font-mono-numbers text-lg font-bold truncate ${
                  value < 0 ? 'text-rose-600' : 'text-text-main'
                }`}>
                  {formatRWF(value)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
