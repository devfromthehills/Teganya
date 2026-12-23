import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { Bell, Check, X } from 'lucide-react';

export default function SmartReminderBanner() {
  const { reminders, convertReminderToExpense, dismissReminder, setActiveTab } = useExpense();

  if (!reminders || reminders.length === 0) return null;

  const activeReminder = reminders[0];
  const extraCount = reminders.length - 1;

  return (
    <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <Bell className="w-4 h-4 text-amber-700 shrink-0" />
        <p className="text-sm text-slate-800 truncate">
          <span className="font-semibold">{activeReminder.title}</span>
          {activeReminder.suggestedAmount && (
            <span className="text-slate-600 font-mono text-xs ml-2">
              {activeReminder.suggestedAmount.toLocaleString()} RWF
            </span>
          )}
        </p>
        {extraCount > 0 && (
          <button
            onClick={() => setActiveTab('reminders')}
            className="text-xs font-semibold text-amber-800 hover:underline shrink-0"
          >
            +{extraCount} more
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0 justify-end">
        <button
          onClick={() => convertReminderToExpense(activeReminder)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition"
        >
          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Confirm</span>
        </button>
        <button
          onClick={() => dismissReminder(activeReminder.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-amber-200/40 transition"
          title="Dismiss reminder"
          aria-label="Dismiss reminder"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
