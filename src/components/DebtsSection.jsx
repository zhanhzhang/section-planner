import React from "react";

function DebtRow({ debt, onChange, onRemove }) {
  const update = (field, val) => onChange({ ...debt, [field]: val });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[1fr_8rem_6rem_8rem_3rem] gap-3 items-end mb-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
      <label className="flex flex-col">
        <span className="text-sm font-medium text-gray-700 mb-1.5">Label</span>
        <input
          className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white"
          type="text"
          value={debt.label}
          onChange={(e) => update("label", e.target.value)}
          placeholder="e.g., House, Car, School"
        />
      </label>
      <label className="flex flex-col">
        <span className="text-sm font-medium text-gray-700 mb-1.5">Balance ($)</span>
        <input
          className="px-3 py-2 border-2 border-gray-200 rounded-lg text-right focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white"
          type="number"
          min="0"
          step="0.01"
          value={debt.balance}
          onChange={(e) => update("balance", Number(e.target.value))}
        />
      </label>
      <label className="flex flex-col">
        <span className="text-sm font-medium text-gray-700 mb-1.5">APR %</span>
        <input
          className="px-3 py-2 border-2 border-gray-200 rounded-lg text-right focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white"
          type="number"
          min="0"
          step="0.01"
          value={debt.aprPercent}
          onChange={(e) => update("aprPercent", Number(e.target.value))}
        />
      </label>
      <label className="flex flex-col">
        <span className="text-sm font-medium text-gray-700 mb-1.5">Payment / year ($)</span>
        <input
          className="px-3 py-2 border-2 border-gray-200 rounded-lg text-right focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white"
          type="number"
          min="0"
          step="0.01"
          value={debt.annualPayment}
          onChange={(e) => update("annualPayment", Number(e.target.value))}
        />
      </label>
      <button
        type="button"
        onClick={onRemove}
        className="h-10 w-10 rounded-lg border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 transition-all font-bold text-xl"
        title="Remove debt"
      >
        ×
      </button>
    </div>
  );
}

export default function DebtsSection({ debts, setDebts }) {
  const addDebt = () => {
    setDebts([
      ...debts,
      { label: "", balance: 0, aprPercent: 0, annualPayment: 0 }
    ]);
  };

  const updateDebt = (idx, updated) => {
    const clone = debts.slice();
    clone[idx] = updated;
    setDebts(clone);
  };

  const removeDebt = (idx) => {
    const clone = debts.slice();
    clone.splice(idx, 1);
    setDebts(clone);
  };

  const totalBalance = debts.reduce((s, d) => s + (d.balance || 0), 0);
  const totalAnnualPay = debts.reduce((s, d) => s + (d.annualPayment || 0), 0);

  return (
    <div className="rounded-2xl shadow-lg bg-white mb-6 border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-200">
      <div className="w-full flex justify-between items-center p-4 bg-gradient-to-r from-indigo-500 to-purple-600 font-semibold text-white rounded-t-2xl">
        <span className="text-lg">Debts</span>
        <button
          type="button"
          className="px-4 py-2 rounded-lg border-2 border-white/30 bg-white/20 hover:bg-white/30 text-white font-medium transition-all"
          onClick={addDebt}
        >
          + Add Debt
        </button>
      </div>
      <div className="p-5 sm:p-6">
        {debts.length === 0 && (
          <p className="text-sm text-gray-600 mb-4 bg-blue-50 border border-blue-100 rounded-lg p-3">
            Add debts like <em className="font-medium">House, Car, School</em> with their balances, APR, and your planned annual payment.
          </p>
        )}
        {debts.map((d, i) => (
          <DebtRow
            key={i}
            debt={d}
            onChange={(upd) => updateDebt(i, upd)}
            onRemove={() => removeDebt(i)}
          />
        ))}
        {debts.length > 0 && (
          <div className="flex justify-end text-sm mt-4 pt-4 border-t border-gray-200">
            <div className="text-right space-y-1">
              <div className="text-gray-700">
                Total Balance: <strong className="text-indigo-700">${totalBalance.toLocaleString()}</strong>
              </div>
              <div className="text-gray-700">
                Total Annual Payments: <strong className="text-indigo-700">${totalAnnualPay.toLocaleString()}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
