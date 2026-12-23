import React, { useState, useRef, useMemo } from 'react';
import { useExpense } from '../../context/ExpenseContext';
import {
  PhoneCall,
  Copy,
  Check,
  Radio,
  Plus
} from 'lucide-react';

const FIELD_META = {
  phone: { label: 'Recipient Phone', placeholder: '0788123456', type: 'tel', token: '078XXXXXXX' },
  code: { label: 'Merchant / Till Code', placeholder: '20491', type: 'text', token: 'MOMO_CODE' },
  meter: { label: 'Meter Number (11 digits)', placeholder: '04192841234', type: 'text', token: 'METER_NUMBER' },
  billId: { label: 'Irembo Bill ID', placeholder: '9901234567', type: 'text', token: 'BILL_ID' },
  amount: { label: 'Amount (RWF)', placeholder: '5000', type: 'number', token: 'AMOUNT' }
};

const CATEGORY_MAP = {
  Transfer: 'food',
  Merchant: 'shopping',
  Telecom: 'utilities',
  Utilities: 'utilities',
  Government: 'utilities',
  Banking: 'income'
};

const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 20000];

function getTemplateFields(template) {
  if (!template) return [];
  return [...template.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
}

export default function USSDQuickActions() {
  const { ussdShortcuts, openCashModal } = useExpense();
  const [selectedSim, setSelectedSim] = useState('sim1');
  const [copiedId, setCopiedId] = useState(null);
  const [activeShortcutId, setActiveShortcutId] = useState(ussdShortcuts[0]?.id || null);
  const [fieldValues, setFieldValues] = useState({});
  const [reference, setReference] = useState('');
  const builderRef = useRef(null);
  const firstInputRef = useRef(null);

  const activeShortcut = useMemo(
    () => ussdShortcuts.find((s) => s.id === activeShortcutId) || ussdShortcuts[0],
    [ussdShortcuts, activeShortcutId]
  );

  const templateFields = useMemo(
    () => getTemplateFields(activeShortcut?.template),
    [activeShortcut]
  );

  const generatedSyntax = useMemo(() => {
    if (!activeShortcut) return '*182#';
    if (!activeShortcut.template) return activeShortcut.code;
    return activeShortcut.template.replace(/\{(\w+)\}/g, (_, key) => {
      const val = (fieldValues[key] || '').trim();
      return val || FIELD_META[key]?.token || key.toUpperCase();
    });
  }, [activeShortcut, fieldValues]);

  const isFullyFilled = useMemo(
    () => templateFields.every((key) => (fieldValues[key] || '').trim().length > 0),
    [templateFields, fieldValues]
  );

  const handleCopyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSelectShortcut = (item) => {
    setActiveShortcutId(item.id);
    setFieldValues({});
    setReference('');
    builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => firstInputRef.current?.focus(), 200);
  };

  const handleFieldChange = (key, value) => {
    setFieldValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogExpense = () => {
    if (!activeShortcut) return;
    openCashModal({
      title: reference.trim() || activeShortcut.title.split('(')[0].trim(),
      amount: Number(fieldValues.amount) || '',
      category: CATEGORY_MAP[activeShortcut.category] || 'utilities',
      paymentMethod: activeShortcut.id === 'bank-pull' ? 'bank' : 'momo',
      note: reference.trim() || `USSD: ${generatedSyntax}`,
      ussdCode: generatedSyntax
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-main font-sans">
            USSD Shortcuts
          </h1>
          <p className="text-sm text-text-muted">
            Pick a shortcut below, fill in the details, then copy, dial, or log it.
          </p>
        </div>

        {/* Dual-SIM Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-white border border-border-hairline rounded-xl shadow-sm self-start sm:self-auto text-xs font-semibold">
          <button
            onClick={() => setSelectedSim('sim1')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
              selectedSim === 'sim1'
                ? 'bg-amber-400 text-slate-900 shadow-sm'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>SIM 1 (MTN)</span>
          </button>
          <button
            onClick={() => setSelectedSim('sim2')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
              selectedSim === 'sim2'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>SIM 2 (Airtel)</span>
          </button>
        </div>
      </div>

      {/* Dynamic Shortcut Builder Box */}
      {activeShortcut && (
        <div
          ref={builderRef}
          className="p-5 sm:p-6 rounded-2xl bg-slate-900 text-white shadow-card space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {activeShortcut.icon && (
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">{activeShortcut.icon}</span>
                </div>
              )}
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-bold font-sans truncate">
                  {activeShortcut.title}
                </h2>
                <p className="text-xs text-slate-400">{activeShortcut.provider}</p>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-400 shrink-0 hidden sm:inline">
              {activeShortcut.code}
            </span>
          </div>

          {/* Dynamic Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {templateFields.map((key, idx) => {
              const meta = FIELD_META[key] || { label: key, placeholder: '', type: 'text' };
              return (
                <div key={key}>
                  <label className="block text-xs text-slate-300 font-medium mb-1">
                    {meta.label}
                  </label>
                  <input
                    ref={idx === 0 ? firstInputRef : undefined}
                    type={meta.type}
                    value={fieldValues[key] || ''}
                    onChange={(e) => handleFieldChange(key, e.target.value)}
                    placeholder={meta.placeholder}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-emerald-400"
                  />
                </div>
              );
            })}

            <div>
              <label className="block text-xs text-slate-300 font-medium mb-1">
                Note / Payee (Optional)
              </label>
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. Lunch or Electricity"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {/* Quick Amount Pills */}
          {templateFields.includes('amount') && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-400 mr-1">Quick fill:</span>
              {QUICK_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => handleFieldChange('amount', String(amt))}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition ${
                    fieldValues.amount === String(amt)
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {amt.toLocaleString()}
                </button>
              ))}
            </div>
          )}

          {/* Generated Live Output Bar */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto">
              <code className="font-mono text-base font-bold text-emerald-400 tracking-wider">
                {generatedSyntax}
              </code>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopyCode('architect', generatedSyntax)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition"
              >
                {copiedId === 'architect' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={`tel:${encodeURIComponent(generatedSyntax)}`}
                className={`px-3.5 py-1.5 rounded-lg text-white text-xs font-semibold flex items-center gap-1.5 transition ${
                  isFullyFilled
                    ? 'bg-emerald-600 hover:bg-emerald-500'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Dial</span>
              </a>

              <button
                type="button"
                onClick={handleLogExpense}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Expense</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Standard USSD Direct Action Cards */}
      <div>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-base font-bold text-text-main font-sans">
            Pre-Configured Operator Shortcuts
          </h2>
          <span className="text-xs text-text-muted">Click any card to fill &amp; dial</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ussdShortcuts.map((item) => {
            const isCopied = copiedId === item.id;
            const isSelected = activeShortcut?.id === item.id;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectShortcut(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectShortcut(item);
                  }
                }}
                className={`p-5 rounded-2xl bg-white border shadow-card hover:shadow-popover hover:border-primary/50 active:scale-[0.99] cursor-pointer transition flex flex-col justify-between gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected ? 'border-primary ring-1 ring-primary/20' : 'border-border-hairline'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {item.icon && (
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                            isSelected
                              ? 'bg-primary-light text-primary'
                              : 'bg-slate-100 text-slate-700 group-hover:bg-primary-light group-hover:text-primary'
                          }`}
                        >
                          <span className="material-symbols-outlined text-base">{item.icon}</span>
                        </span>
                      )}
                      <span className="text-xs font-semibold text-text-muted">
                        {item.provider}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="text-[11px] font-semibold text-primary bg-primary-light px-2 py-0.5 rounded-full">
                        Active
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-text-main group-hover:text-primary transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="font-mono text-sm font-bold text-slate-900 bg-slate-100 group-hover:bg-emerald-50 group-hover:text-primary px-2.5 py-1 rounded-lg border border-slate-200 group-hover:border-emerald-200 transition">
                    {item.code}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyCode(item.id, item.code);
                      }}
                      className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                      title="Copy code"
                      aria-label={`Copy ${item.code}`}
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <a
                      href={`tel:${encodeURIComponent(item.code)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="px-3.5 py-2 rounded-lg bg-secondary-dark hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Dial</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
