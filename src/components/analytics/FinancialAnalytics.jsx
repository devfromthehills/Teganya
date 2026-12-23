import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { CheckCircle2 } from 'lucide-react';
import VelocityChart from '../overview/VelocityChart';

export default function FinancialAnalytics() {
  const { stats, categories, balances } = useExpense();

  const totalExpense = stats.totalExpense || 1;
  const cashPercent = Math.round((stats.cashExpense / totalExpense) * 100);
  const digitalPercent = 100 - cashPercent;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-main font-sans">
          Financial Analytics &amp; Velocity
        </h1>
        <p className="text-sm text-text-muted">
          Deep telemetry on category burn rates, digital vs off-app cash allocations, and budget headroom.
        </p>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Net Monthly Outflow */}
        <div className="p-5 rounded-2xl bg-white border border-border-hairline shadow-card space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
            Total Monthly Outflow
          </span>
          <div className="font-mono-numbers text-2xl sm:text-3xl font-bold text-slate-900">
            {stats.totalExpense.toLocaleString()} RWF
          </div>
          <p className="text-xs text-text-muted">
            Average velocity: <span className="font-mono font-semibold text-emerald-700">~{stats.dailyAverage.toLocaleString()} RWF/day</span>
          </p>
        </div>

        {/* Digital vs Cash Split */}
        <div className="p-5 rounded-2xl bg-white border border-border-hairline shadow-card space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
            Cash vs Digital Split
          </span>
          <div className="flex items-center gap-3">
            <div className="font-mono-numbers text-2xl sm:text-3xl font-bold text-text-main">
              {digitalPercent}% <span className="text-sm font-normal text-text-muted">MoMo</span>
            </div>
            <div className="font-mono-numbers text-xl font-bold text-amber-600">
              {cashPercent}% <span className="text-sm font-normal text-text-muted">Cash</span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="w-full h-2 rounded-full bg-amber-200 overflow-hidden flex">
            <div className="bg-primary h-full transition-all" style={{ width: `${digitalPercent}%` }}></div>
          </div>
        </div>

        {/* Savings & Surplus */}
        <div className="p-5 rounded-2xl bg-white border border-border-hairline shadow-card space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
            Net Monthly Surplus
          </span>
          <div className={`font-mono-numbers text-2xl sm:text-3xl font-bold ${
            stats.totalIncome - stats.totalExpense < 0 ? 'text-rose-600' : 'text-emerald-700'
          }`}>
            {(stats.totalIncome - stats.totalExpense).toLocaleString()} RWF
          </div>
          <p className="text-xs text-emerald-800 font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Positive financial reserve ratio
          </p>
        </div>
      </div>

      {/* Expense Velocity Chart */}
      <VelocityChart />

      {/* Category Budget Breakdown */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-border-hairline shadow-card space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-text-main font-sans">
              Budget Category Allocations
            </h2>
            <p className="text-xs text-text-muted">
              Monitoring threshold limits across monthly household &amp; lifestyle tags
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
            October 2026 Cycle
          </span>
        </div>

        <div className="space-y-4">
          {categories
            .filter((c) => c.monthlyBudget > 0)
            .map((cat) => {
              const spent = stats.byCategory[cat.id] || 0;
              const budget = cat.monthlyBudget;
              const percent = Math.min(100, Math.round((spent / budget) * 100));
              const isOver = spent > budget;

              return (
                <div key={cat.id} className="space-y-1.5 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg" style={{ color: cat.colorHex }}>
                        {cat.icon}
                      </span>
                      <span className="font-bold text-text-main">{cat.label}</span>
                    </div>

                    <div className="font-mono-numbers">
                      <span className="font-bold text-text-main">{spent.toLocaleString()} RWF</span>
                      <span className="text-text-muted"> / {budget.toLocaleString()} RWF</span>
                      <span className={`ml-2 font-bold ${isOver ? 'text-rose-600' : 'text-slate-600'}`}>
                        ({percent}%)
                      </span>
                    </div>
                  </div>

                  {/* Visual Progress Track */}
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver
                          ? 'bg-rose-600'
                          : percent > 75
                          ? 'bg-amber-500'
                          : 'bg-primary'
                      }`}
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
