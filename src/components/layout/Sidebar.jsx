import React from 'react';
import { useExpense } from '../../context/ExpenseContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, reminders } = useExpense();
  const unreadCount = reminders.length;

  const navItems = [
    { id: 'overview', label: 'Overview', materialIcon: 'dashboard' },
    { id: 'expenses', label: 'Expenses', materialIcon: 'receipt_long' },
    { id: 'analytics', label: 'Analytics', materialIcon: 'monitoring' },
    { id: 'ussd', label: 'USSD', materialIcon: 'phone_forwarded' },
    { id: 'reminders', label: 'Reminders', materialIcon: 'notifications', count: unreadCount }
  ];

  return (
    <aside className="w-56 bg-white border-r border-border-hairline p-4 flex flex-col justify-between shrink-0 hidden lg:flex min-h-[calc(100vh-61px)]">
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-primary-light text-primary'
                  : 'text-text-muted hover:text-text-main hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-xl ${
                    isActive ? 'text-primary' : 'text-slate-400'
                  }`}
                >
                  {item.materialIcon}
                </span>
                <span>{item.label}</span>
              </div>
              {item.count > 0 && (
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-border-hairline px-3">
        <p className="text-[11px] text-slate-400">
          Teganya &bull; RWF
        </p>
      </div>
    </aside>
  );
}
