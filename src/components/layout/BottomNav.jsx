import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { Plus } from 'lucide-react';

export default function BottomNav() {
  const { activeTab, setActiveTab, openCashModal } = useExpense();

  const items = [
    { id: 'overview', icon: 'dashboard', label: 'Home' },
    { id: 'expenses', icon: 'receipt_long', label: 'Expenses' },
    { id: 'cash_fab', isFab: true },
    { id: 'analytics', icon: 'monitoring', label: 'Analytics' },
    { id: 'ussd', icon: 'phone_forwarded', label: 'USSD' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border-hairline px-3 py-1.5 flex items-center justify-around lg:hidden shadow-lg">
      {items.map((item) => {
        if (item.isFab) {
          return (
            <button
              key="fab"
              onClick={() => openCashModal()}
              className="relative -top-4 w-12 h-12 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center shadow-glow active:scale-95 transition"
              title="Quick Log Cash"
            >
              <Plus className="w-6 h-6 stroke-[3]" />
            </button>
          );
        }

        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-lg text-xs font-semibold transition ${
              isActive ? 'text-primary' : 'text-text-muted hover:text-text-main'
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${isActive ? 'text-primary' : 'text-slate-400'}`}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
