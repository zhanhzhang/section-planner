import React, { useState } from "react";

export default function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl shadow-lg bg-white mb-6 border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-200">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center p-4 bg-gradient-to-r from-indigo-500 to-purple-600 font-semibold text-white rounded-t-2xl hover:from-indigo-600 hover:to-purple-700 transition-all"
        aria-expanded={open}
      >
        <span className="text-lg">{title}</span>
        <span className="text-2xl leading-none font-light transform transition-transform duration-200">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="p-5 sm:p-6">{children}</div>}
    </div>
  );
}
