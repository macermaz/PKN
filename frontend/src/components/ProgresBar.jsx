import React from 'react';

export default function ProgressBar({ value, max }) {
  const percent = (value / max) * 100;
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div
        className="bg-[var(--primary)] h-2.5 rounded-full"
        style={{ width: `${percent}%` }}
      ></div>
    </div>
  );
}
