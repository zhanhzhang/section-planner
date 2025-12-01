import React from "react";
import FieldRow from "./FieldRow";
import Section from "./Section";

export default function ContributionSection({ afterTax, setAfterTax, taxDeferred, setTaxDeferred, taxFree, setTaxFree }) {
  const total =
    (Number(afterTax) || 0) +
    (Number(taxDeferred) || 0) +
    (Number(taxFree) || 0);

  return (
    <Section title="Annual Pre‑Retirement Contributions">
      <FieldRow label="After‑Tax (e.g., Savings Account)" suffix="/ year" value={afterTax} onChange={setAfterTax} />
      <FieldRow label="Tax‑Deferred (e.g., 401(k))" suffix="/ year" value={taxDeferred} onChange={setTaxDeferred} />
      <FieldRow label="Tax‑Free (e.g., Roth IRA)" suffix="/ year" value={taxFree} onChange={setTaxFree} />
      <div className="text-right text-sm font-semibold text-indigo-700 mt-3 pt-3 border-t border-gray-200">
        Total: <span className="text-lg">${total.toLocaleString()}</span>
      </div>
    </Section>
  );
}
