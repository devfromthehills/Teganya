import React from 'react';
import { Loader2 } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ExpenseProvider, useExpense } from './context/ExpenseContext';
import AuthScreen from './components/auth/AuthScreen';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';
import BalanceCards from './components/overview/BalanceCards';
import SmartReminderBanner from './components/overview/SmartReminderBanner';
import RecentTransactions from './components/overview/RecentTransactions';
import USSDQuickActions from './components/ussd/USSDQuickActions';
import ExpensesList from './components/expenses/ExpensesList';
import FinancialAnalytics from './components/analytics/FinancialAnalytics';
import SmartRemindersView from './components/reminders/SmartRemindersView';
import QuickCashLogModal from './components/modals/QuickCashLogModal';
import StartingBalancesModal from './components/modals/StartingBalancesModal';

function MainContent() {
  const { activeTab, dataLoading, syncError } = useExpense();

  return (
    <div className="min-h-screen bg-surface-canvas flex flex-col font-sans">
      <Header />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-12 max-w-5xl min-w-0 space-y-6">
          {syncError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-800">
              {syncError}
            </div>
          )}

          {dataLoading ? (
            <div className="flex items-center justify-center py-20 text-text-muted gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading your data...</span>
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <BalanceCards />
                  <SmartReminderBanner />
                  <RecentTransactions />
                </div>
              )}

              {activeTab === 'ussd' && <USSDQuickActions />}
              {activeTab === 'expenses' && <ExpensesList />}
              {activeTab === 'analytics' && <FinancialAnalytics />}
              {activeTab === 'reminders' && <SmartRemindersView />}
            </>
          )}
        </main>
      </div>

      <BottomNav />
      <QuickCashLogModal />
      <StartingBalancesModal />
    </div>
  );
}

function AppGate() {
  const { isSupabaseConfigured, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-canvas flex items-center justify-center text-text-muted gap-2 text-sm font-sans">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Loading Teganya...</span>
      </div>
    );
  }

  if (isSupabaseConfigured && !user) {
    return <AuthScreen />;
  }

  return (
    <ExpenseProvider>
      <MainContent />
    </ExpenseProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppGate />
    </AuthProvider>
  );
}
