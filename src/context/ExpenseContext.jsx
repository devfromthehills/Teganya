import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  INITIAL_TRANSACTIONS,
  INITIAL_CATEGORIES,
  INITIAL_USSD_SHORTCUTS,
  INITIAL_REMINDERS
} from '../data/initialData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from './AuthContext';

const DEFAULT_BASE_BALANCES = {
  momo: 385000,
  cash: 42500,
  bank: 1250000
};

const ExpenseContext = createContext(null);

function mapTxFromDb(row) {
  return {
    id: row.id,
    title: row.title,
    amount: Number(row.amount),
    category: row.category,
    type: row.type,
    paymentMethod: row.payment_method,
    date: row.date,
    time: row.time || '',
    note: row.note || '',
    ussdCode: row.ussd_code || ''
  };
}

function mapReminderFromDb(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description || '',
    suggestedAmount: row.suggested_amount !== null ? Number(row.suggested_amount) : null,
    suggestedCategory: row.suggested_category || 'food',
    timestamp: row.timestamp_label || '',
    resolved: Boolean(row.resolved)
  };
}

function readLocalJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function ExpenseProvider({ children }) {
  const { user } = useAuth();
  const useRemote = isSupabaseConfigured && Boolean(user && supabase);

  const [transactions, setTransactions] = useState(() =>
    isSupabaseConfigured ? [] : readLocalJson('teganya_transactions', INITIAL_TRANSACTIONS)
  );
  const [reminders, setReminders] = useState(() =>
    isSupabaseConfigured ? [] : readLocalJson('teganya_reminders', INITIAL_REMINDERS)
  );
  const [baseBalances, setBaseBalances] = useState(() =>
    isSupabaseConfigured
      ? { momo: 0, cash: 0, bank: 0 }
      : readLocalJson('teganya_base_balances', DEFAULT_BASE_BALANCES)
  );

  const [dataLoading, setDataLoading] = useState(useRemote);
  const [syncError, setSyncError] = useState('');

  const [categories] = useState(INITIAL_CATEGORIES);
  const [ussdShortcuts] = useState(INITIAL_USSD_SHORTCUTS);
  const [activeTab, setActiveTab] = useState('overview');

  // Modals state
  const [isCashModalOpen, setIsCashModalOpen] = useState(false);
  const [cashModalPrefill, setCashModalPrefill] = useState(null);
  const [isBalanceModalOpen, setIsBalanceModalOpen] = useState(false);

  // Filter state for Expenses tab
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMethod, setSelectedMethod] = useState('all');

  // Load user data from Supabase when signed in
  const refreshData = useCallback(async () => {
    if (!useRemote) return;
    setDataLoading(true);
    setSyncError('');

    try {
      const [profileRes, txRes, remRes] = await Promise.all([
        supabase
          .from('profiles')
          .select('base_momo, base_cash, base_bank')
          .eq('id', user.id)
          .maybeSingle(),
        supabase
          .from('transactions')
          .select('*')
          .order('date', { ascending: false })
          .order('created_at', { ascending: false }),
        supabase
          .from('reminders')
          .select('*')
          .eq('resolved', false)
          .order('created_at', { ascending: false })
      ]);

      if (profileRes.error) throw profileRes.error;
      if (txRes.error) throw txRes.error;
      if (remRes.error) throw remRes.error;

      if (profileRes.data) {
        setBaseBalances({
          momo: Number(profileRes.data.base_momo) || 0,
          cash: Number(profileRes.data.base_cash) || 0,
          bank: Number(profileRes.data.base_bank) || 0
        });
      } else {
        await supabase
          .from('profiles')
          .upsert({ id: user.id, email: user.email }, { onConflict: 'id' });
        setBaseBalances({ momo: 0, cash: 0, bank: 0 });
      }

      setTransactions((txRes.data || []).map(mapTxFromDb));
      setReminders((remRes.data || []).map(mapReminderFromDb));
    } catch (err) {
      console.error('Supabase load error:', err);
      setSyncError(err?.message || 'Could not load your data from Supabase.');
    } finally {
      setDataLoading(false);
    }
  }, [useRemote, user]);

  useEffect(() => {
    if (useRemote) {
      refreshData();
    } else if (!isSupabaseConfigured) {
      setDataLoading(false);
    } else {
      setTransactions([]);
      setReminders([]);
      setBaseBalances({ momo: 0, cash: 0, bank: 0 });
      setDataLoading(false);
    }
  }, [useRemote, refreshData]);

  // Persist to localStorage only in local demo mode
  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      localStorage.setItem('teganya_transactions', JSON.stringify(transactions));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, [transactions]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      localStorage.setItem('teganya_reminders', JSON.stringify(reminders));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, [reminders]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      localStorage.setItem('teganya_base_balances', JSON.stringify(baseBalances));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, [baseBalances]);

  // Dynamic Balances calculation
  const balances = useMemo(() => {
    let momoDiff = 0;
    let cashDiff = 0;
    let bankDiff = 0;

    transactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      const mult = tx.type === 'income' ? 1 : -1;
      if (tx.paymentMethod === 'momo') momoDiff += amt * mult;
      else if (tx.paymentMethod === 'cash') cashDiff += amt * mult;
      else if (tx.paymentMethod === 'bank') bankDiff += amt * mult;
    });

    const momo = (Number(baseBalances.momo) || 0) + momoDiff;
    const cash = (Number(baseBalances.cash) || 0) + cashDiff;
    const bank = (Number(baseBalances.bank) || 0) + bankDiff;
    const total = momo + cash + bank;

    return { total, momo, cash, bank, currency: 'RWF' };
  }, [transactions, baseBalances]);

  // Monthly stats
  const stats = useMemo(() => {
    let totalExpense = 0;
    let totalIncome = 0;
    let cashExpense = 0;
    let digitalExpense = 0;
    const byCategory = {};

    categories.forEach((c) => {
      byCategory[c.id] = 0;
    });

    transactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'expense') {
        totalExpense += amt;
        if (tx.paymentMethod === 'cash') cashExpense += amt;
        else digitalExpense += amt;

        if (byCategory[tx.category] !== undefined) {
          byCategory[tx.category] += amt;
        } else {
          byCategory[tx.category] = amt;
        }
      } else if (tx.type === 'income') {
        totalIncome += amt;
      }
    });

    return {
      totalExpense,
      totalIncome,
      cashExpense,
      digitalExpense,
      byCategory,
      dailyAverage: Math.round(totalExpense / 30)
    };
  }, [transactions, categories]);

  // Actions
  const addTransaction = async (newTx) => {
    const date = newTx.date || new Date().toISOString().split('T')[0];
    const time =
      newTx.time ||
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (useRemote) {
      setSyncError('');
      const payload = {
        user_id: user.id,
        title: newTx.title,
        amount: Number(newTx.amount),
        category: newTx.category || 'food',
        type: newTx.type || 'expense',
        payment_method: newTx.paymentMethod || 'cash',
        date,
        time,
        note: newTx.note || null,
        ussd_code: newTx.ussdCode || null
      };

      const { data, error } = await supabase
        .from('transactions')
        .insert(payload)
        .select()
        .single();

      if (error) {
        setSyncError(error.message);
        console.error('Supabase insert transaction error:', error);
        return;
      }

      setTransactions((prev) => [mapTxFromDb(data), ...prev]);
      return;
    }

    const tx = {
      id: `tx-${Date.now()}`,
      date,
      time,
      ...newTx
    };
    setTransactions((prev) => [tx, ...prev]);
  };

  const deleteTransaction = async (id) => {
    const previous = transactions;
    setTransactions((prev) => prev.filter((t) => t.id !== id));

    if (useRemote) {
      setSyncError('');
      const { error } = await supabase.from('transactions').delete().eq('id', id);
      if (error) {
        setTransactions(previous);
        setSyncError(error.message);
        console.error('Supabase delete transaction error:', error);
      }
    }
  };

  const updateBaseBalances = async (nextBalances) => {
    const cleaned = {
      momo: Number(nextBalances.momo) || 0,
      cash: Number(nextBalances.cash) || 0,
      bank: Number(nextBalances.bank) || 0
    };

    if (useRemote) {
      setSyncError('');
      const { error } = await supabase
        .from('profiles')
        .upsert(
          {
            id: user.id,
            email: user.email,
            base_momo: cleaned.momo,
            base_cash: cleaned.cash,
            base_bank: cleaned.bank,
            updated_at: new Date().toISOString()
          },
          { onConflict: 'id' }
        );

      if (error) {
        setSyncError(error.message);
        console.error('Supabase update balances error:', error);
        return { error };
      }
    }

    setBaseBalances(cleaned);
    return { error: null };
  };

  const openCashModal = (prefill = null) => {
    setCashModalPrefill(prefill);
    setIsCashModalOpen(true);
  };

  const closeCashModal = () => {
    setCashModalPrefill(null);
    setIsCashModalOpen(false);
  };

  const openBalanceModal = () => setIsBalanceModalOpen(true);
  const closeBalanceModal = () => setIsBalanceModalOpen(false);

  const dismissReminder = async (id) => {
    const previous = reminders;
    setReminders((prev) => prev.filter((r) => r.id !== id));

    if (useRemote) {
      setSyncError('');
      const { error } = await supabase
        .from('reminders')
        .update({ resolved: true })
        .eq('id', id);
      if (error) {
        setReminders(previous);
        setSyncError(error.message);
        console.error('Supabase dismiss reminder error:', error);
      }
    }
  };

  const convertReminderToExpense = async (reminder, finalAmount, note) => {
    await addTransaction({
      title: reminder.title.replace('Unlogged Cash: ', '').replace('Suspected ', ''),
      category: reminder.suggestedCategory || 'food',
      amount: finalAmount || reminder.suggestedAmount || 1000,
      type: 'expense',
      paymentMethod: 'cash',
      note: note || reminder.description
    });
    await dismissReminder(reminder.id);
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        baseBalances,
        balances,
        stats,
        categories,
        ussdShortcuts,
        reminders,
        dataLoading,
        syncError,
        isRemote: useRemote,
        refreshData,
        updateBaseBalances,
        activeTab,
        setActiveTab,
        isCashModalOpen,
        openCashModal,
        closeCashModal,
        cashModalPrefill,
        isBalanceModalOpen,
        openBalanceModal,
        closeBalanceModal,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedMethod,
        setSelectedMethod,
        addTransaction,
        deleteTransaction,
        dismissReminder,
        convertReminderToExpense
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpense() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpense must be used within ExpenseProvider');
  return ctx;
}
