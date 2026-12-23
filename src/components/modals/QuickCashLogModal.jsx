import React, { useState, useEffect } from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { X, Check, Wallet, Smartphone, Building2 } from 'lucide-react';

export default function QuickCashLogModal() {
  const { isCashModalOpen, closeCashModal, cashModalPrefill, categories, addTransaction } = useExpense();

  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (cashModalPrefill) {
      const nextType = cashModalPrefill.type || 'expense';
      setType(nextType);
      setTitle(cashModalPrefill.title || '');
      setAmount(cashModalPrefill.amount ? String(cashModalPrefill.amount) : '');
      setCategory(cashModalPrefill.category || (nextType === 'income' ? 'income' : 'food'));
      setPaymentMethod(cashModalPrefill.paymentMethod || 'cash');
      setNote(cashModalPrefill.note || '');
    } else {
      setType('expense');
      setTitle('');
      setAmount('');
      setCategory('food');
      setPaymentMethod('cash');
      setNote('');
    }
  }, [cashModalPrefill, isCashModalOpen]);

  if (!isCashModalOpen) return null;

  const isIncome = type === 'income';

  const handleTypeChange = (nextType) => {
    setType(nextType);
    if (nextType === 'income') {
      setCategory('income');
    } else if (category === 'income') {
      setCategory('food');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!num || num <= 0) return;

    addTransaction({
      title:
        title.trim() ||
        (isIncome
          ? 'Amount Received'
          : `${categories.find((c) => c.id === category)?.label || 'Cash'} Expense`),
      amount: num,
      category: isIncome ? 'income' : category,
      paymentMethod,
      type,
      note: note.trim(),
      ...(cashModalPrefill?.ussdCode ? { ussdCode: cashModalPrefill.ussdCode } : {})
    });

    closeCashModal();
  };

  const quickAmounts = [1000, 1500, 2000, 5000, 10000, 20000];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-modal border border-border-hairline overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">payments</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-text-main font-sans">
                {isIncome ? 'Record Amount Received' : 'Record Expense'}
              </h2>
              <p className="text-xs text-text-muted">Instant ledger synchronization</p>
            </div>
          </div>
          <button
            onClick={closeCashModal}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Expense / Income Toggle */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100">
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                !isIncome
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Expense (Spent)
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                isIncome
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Income (Received)
            </button>
          </div>

          {/* Amount Field */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
              {isIncome ? 'Amount Received (RWF)' : 'Expense Amount (RWF)'}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-slate-400">
                RWF
              </span>
              <input
                type="number"
                required
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full pl-16 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-2xl font-bold font-mono-numbers text-text-main focus:bg-white focus:outline-none focus:border-primary transition"
              />
            </div>

            {/* Quick Amount Pills */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {quickAmounts.map((q) => (
                <button
                  type="button"
                  key={q}
                  onClick={() => setAmount(String(q))}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  +{q.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
              {isIncome ? 'Sender / Source' : 'Payee / Description'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                isIncome
                  ? 'e.g. Salary, Client Payment, or MoMo Received'
                  : 'e.g. Moto to Kimironko or Question Coffee'
              }
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-text-main focus:bg-white focus:outline-none focus:border-primary transition"
            />
          </div>

          {/* Category Chips (Expense only) */}
          {!isIncome && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                Category Tag
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories
                  .filter((c) => c.id !== 'income')
                  .map((cat) => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setCategory(cat.id)}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2 text-xs font-semibold transition ${
                        category === cat.id
                          ? 'border-primary bg-emerald-50 text-emerald-950 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="material-symbols-outlined text-base" style={{ color: cat.colorHex }}>
                        {cat.icon}
                      </span>
                      <span className="truncate">{cat.label}</span>
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Payment Method */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
              {isIncome ? 'Received Into' : 'Payment Source'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'cash', label: 'Cash In Hand', icon: Wallet },
                { id: 'momo', label: 'MTN MoMo', icon: Smartphone },
                { id: 'bank', label: 'Bank Account', icon: Building2 }
              ].map((m) => {
                const Icon = m.icon;
                const isSelected = paymentMethod === m.id;
                return (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
              Optional Note
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Additional memo or receipt reference"
              className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-text-main focus:bg-white focus:outline-none focus:border-primary transition"
            />
          </div>

          {/* Submit Buttons */}
          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={closeCashModal}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold shadow-glow transition flex items-center justify-center gap-1.5 active:scale-95"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>{isIncome ? 'Record Income' : 'Record Expense'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
