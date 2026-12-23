import React, { useState, useEffect } from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { X, Check, Loader2 } from 'lucide-react';

export default function StartingBalancesModal() {
  const {
    isBalanceModalOpen,
    closeBalanceModal,
    balances,
    baseBalances,
    updateBaseBalances
  } = useExpense();
  const [momo, setMomo] = useState('');
  const [cash, setCash] = useState('');
  const [bank, setBank] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isBalanceModalOpen) {
      setMomo(String(balances.momo ?? 0));
      setCash(String(balances.cash ?? 0));
      setBank(String(balances.bank ?? 0));
      setErrorMsg('');
    }
  }, [isBalanceModalOpen, balances]);

  if (!isBalanceModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    // Adjust starting balances so each account matches the exact value entered
    const momoDiff = balances.momo - baseBalances.momo;
    const cashDiff = balances.cash - baseBalances.cash;
    const bankDiff = balances.bank - baseBalances.bank;

    const { error } = await updateBaseBalances({
      momo: (Number(momo) || 0) - momoDiff,
      cash: (Number(cash) || 0) - cashDiff,
      bank: (Number(bank) || 0) - bankDiff
    });

    setSaving(false);
    if (error) {
      setErrorMsg(error.message || 'Could not save balances.');
      return;
    }
    closeBalanceModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-modal border border-border-hairline overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-text-main font-sans">
              Edit Balances
            </h2>
            <p className="text-xs text-text-muted">
              Update the current balance for each account in RWF.
            </p>
          </div>
          <button
            type="button"
            onClick={closeBalanceModal}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
              {errorMsg}
            </div>
          )}

          {[
            { id: 'base-momo', label: 'MoMo Wallet (RWF)', value: momo, setter: setMomo },
            { id: 'base-cash', label: 'Physical Cash (RWF)', value: cash, setter: setCash },
            { id: 'base-bank', label: 'Bank Accounts (RWF)', value: bank, setter: setBank }
          ].map(({ id, label, value, setter }) => (
            <div key={id}>
              <label htmlFor={id} className="block text-xs font-semibold text-text-muted mb-1.5">
                {label}
              </label>
              <input
                id={id}
                type="number"
                step="any"
                value={value}
                onChange={(e) => setter(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono-numbers text-sm font-semibold text-text-main focus:bg-white focus:outline-none focus:border-primary transition"
              />
            </div>
          ))}

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={closeBalanceModal}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>Save Balances</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
