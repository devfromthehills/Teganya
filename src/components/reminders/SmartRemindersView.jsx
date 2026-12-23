import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { BellRing, Check, X, Plus, Sparkles, MapPin, Clock } from 'lucide-react';

export default function SmartRemindersView() {
  const { reminders, convertReminderToExpense, dismissReminder, openCashModal } = useExpense();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-main font-sans">
          Smart Reminders &amp; Cash Prompts
        </h1>
        <p className="text-sm text-text-muted">
          AI &amp; Location-aware prompts to ensure physical off-app cash spending never slips untracked.
        </p>
      </div>

      {reminders.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-border-hairline shadow-card text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
            <Check className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-text-main">All Cash Reconciled!</h3>
          <p className="text-xs text-text-muted max-w-sm mx-auto">
            You have no pending cash reminders. Every withdrawal has been tagged and accounted for.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reminders.map((r) => (
            <div
              key={r.id}
              className="p-5 rounded-2xl bg-white border border-amber-200/80 shadow-card hover:shadow-popover transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden"
            >
              <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-amber-500"></div>

              <div className="flex items-start gap-3 pl-2">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">notifications_active</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-100 px-2 py-0.5 rounded font-mono">
                      Untracked Cash Outflow
                    </span>
                    <span className="text-xs text-text-muted">{r.timestamp}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    {r.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <button
                  onClick={() => convertReminderToExpense(r)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm transition active:scale-95"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Confirm {r.suggestedAmount?.toLocaleString()} RWF</span>
                </button>

                <button
                  onClick={() =>
                    openCashModal({
                      amount: r.suggestedAmount,
                      category: r.suggestedCategory,
                      title: r.title.replace('Unlogged Cash: ', '')
                    })
                  }
                  className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  Edit &amp; Log
                </button>

                <button
                  onClick={() => dismissReminder(r.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                  title="Dismiss"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
