import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { useAuth } from '../../context/AuthContext';
import { Plus, Bell, LogOut } from 'lucide-react';

export default function Header() {
  const { openCashModal, reminders, activeTab, setActiveTab } = useExpense();
  const { user, signOut } = useAuth();
  const unreadReminders = reminders.length;

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-border-hairline px-4 sm:px-6 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-2.5 text-left"
        >
          <img
            src="/teganya-logo.png"
            alt="Teganya"
            className="w-9 h-9 rounded-xl object-cover"
          />
          <span className="text-lg font-bold tracking-tight text-text-main font-sans">
            Teganya
          </span>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('reminders')}
            className={`relative p-2 rounded-xl transition ${
              activeTab === 'reminders'
                ? 'bg-amber-100 text-amber-900'
                : 'text-text-muted hover:text-text-main hover:bg-slate-100'
            }`}
            title="Reminders"
            aria-label="Reminders"
          >
            <Bell className="w-5 h-5" />
            {unreadReminders > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-white font-mono text-[10px] font-bold flex items-center justify-center">
                {unreadReminders}
              </span>
            )}
          </button>

          <button
            onClick={() => openCashModal()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition shadow-sm active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add</span>
          </button>

          {user && (
            <button
              type="button"
              onClick={signOut}
              className="p-2 rounded-xl text-text-muted hover:text-text-main hover:bg-slate-100 transition"
              title={`Sign out (${user.email})`}
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
