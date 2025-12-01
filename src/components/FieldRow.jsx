import React from "react";

export default function FieldRow({ label, suffix = "", value, onChange, type = "number", min = 0, step = "any" }) {
  const isNumber = type === "number";
  const displayValue = value === null || value === undefined ? "" : value;

  function handleChange(e) {
    const raw = e.target.value;
    if (isNumber) {
      // Let the input be visually empty while treating it as 0 in calculations.
      // We keep the raw string here and convert to Number where it's actually used.
      onChange(raw === "" ? "" : raw);
    } else {
      onChange(raw);
    }
  }

  return (
    <label className="grid grid-cols-[1fr_auto_auto] gap-4 items-center mb-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
      <span className="text-gray-700 font-medium">{label}</span>
      <input
        className="px-4 py-2.5 border-2 border-gray-200 rounded-lg text-right w-40 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white"
        type={type}
        min={isNumber ? min : undefined}
        step={isNumber ? step : undefined}
        value={displayValue}
        onChange={handleChange}
      />
      <span className="text-gray-600 w-16 font-medium">{suffix}</span>
    </label>
  );
}
