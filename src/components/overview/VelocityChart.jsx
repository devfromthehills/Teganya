import React, { useState, useMemo } from 'react';
import { useExpense } from '../../context/ExpenseContext';

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatShortDay(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

function formatShortDate(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function VelocityChart() {
  const { transactions } = useExpense();
  const [timeframe, setTimeframe] = useState('week');

  const { buckets, maxAmount, periodTotal } = useMemo(() => {
    const expenses = transactions.filter((tx) => tx.type === 'expense' && tx.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let result = [];

    if (timeframe === 'week') {
      const totalsByDay = {};
      expenses.forEach((tx) => {
        totalsByDay[tx.date] = (totalsByDay[tx.date] || 0) + (Number(tx.amount) || 0);
      });

      for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = toDateKey(d);
        result.push({
          key,
          label: i === 0 ? 'Today' : formatShortDay(d),
          title: formatShortDate(d),
          amount: totalsByDay[key] || 0
        });
      }
    } else {
      // Last 4 rolling 7-day periods ending today
      for (let w = 3; w >= 0; w--) {
        const end = new Date(today);
        end.setDate(today.getDate() - w * 7);
        const start = new Date(end);
        start.setDate(end.getDate() - 6);

        const startKey = toDateKey(start);
        const endKey = toDateKey(end);

        const sum = expenses.reduce((acc, tx) => {
          if (tx.date >= startKey && tx.date <= endKey) {
            return acc + (Number(tx.amount) || 0);
          }
          return acc;
        }, 0);

        result.push({
          key: `${startKey}_${endKey}`,
          label: `${formatShortDate(start)}–${end.getDate()}`,
          title: `${formatShortDate(start)} to ${formatShortDate(end)}`,
          amount: sum
        });
      }
    }

    const max = Math.max(...result.map((b) => b.amount), 0);
    const total = result.reduce((acc, b) => acc + b.amount, 0);

    return { buckets: result, maxAmount: max, periodTotal: total };
  }, [transactions, timeframe]);

  return (
    <section className="bg-white rounded-2xl border border-border-hairline p-5 sm:p-6 shadow-card space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-text-main font-sans">
            Spending Trend
          </h2>
          <p className="text-xs text-text-muted mt-0.5">
            {timeframe === 'week' ? 'Last 7 days' : 'Last 4 weeks'}
            {periodTotal > 0 && (
              <span className="font-mono-numbers font-semibold text-text-main ml-1.5">
                &bull; {periodTotal.toLocaleString()} RWF
              </span>
            )}
          </p>
        </div>

        {/* Week / Month Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl self-start sm:self-auto text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTimeframe('week')}
            className={`px-3 py-1 rounded-lg transition ${
              timeframe === 'week'
                ? 'bg-white text-text-main shadow-sm'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            Week
          </button>
          <button
            type="button"
            onClick={() => setTimeframe('month')}
            className={`px-3 py-1 rounded-lg transition ${
              timeframe === 'month'
                ? 'bg-white text-text-main shadow-sm'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            Month
          </button>
        </div>
      </div>

      {periodTotal === 0 ? (
        <div className="h-44 flex items-center justify-center rounded-xl bg-slate-50 border border-dashed border-slate-200 px-4 text-center">
          <p className="text-xs text-text-muted">
            No expenses recorded in the {timeframe === 'week' ? 'last 7 days' : 'last 4 weeks'}.
          </p>
        </div>
      ) : (
        <div className="pt-2">
          <div className="h-44 flex items-end justify-between gap-3 px-2 border-b border-slate-100 pb-2">
            {buckets.map((d) => {
              const heightPct = maxAmount > 0 ? (d.amount / maxAmount) * 100 : 0;
              return (
                <div
                  key={d.key}
                  title={`${d.title}: ${d.amount.toLocaleString()} RWF`}
                  className="flex-1 flex flex-col items-center gap-1.5 group h-full justify-end min-w-0"
                >
                  <span className="font-mono-numbers text-[10px] text-text-muted opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    {d.amount > 0 ? d.amount.toLocaleString() : '0'}
                  </span>
                  <div className="w-full flex-1 flex items-end justify-center">
                    <div
                      className={`w-full max-w-[48px] rounded-t-lg transition-all ${
                        d.amount > 0 ? 'bg-primary group-hover:bg-primary-mint' : 'bg-slate-200'
                      }`}
                      style={{ height: d.amount > 0 ? `${Math.max(heightPct, 4)}%` : '3px' }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600 font-sans truncate max-w-full">
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
