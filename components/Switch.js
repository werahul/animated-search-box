import React from "react";

export default function Switch({ checked, onChange, label }) {
  return (
    <label className="flex items-center cursor-pointer gap-2">
      <span className="text-sm">{label}</span>
      <span className="relative inline-block w-10 h-6">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="opacity-0 w-0 h-0 peer"
        />
        <span className="absolute left-0 top-0 w-10 h-6 rounded-full bg-gray-200 peer-checked:bg-black transition" />
        <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white border border-gray-300 peer-checked:translate-x-4 transition-transform" />
      </span>
    </label>
  );
}