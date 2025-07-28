import React from 'react';

export default function MessageBubble({ text, color }) {
  const colorMap = {
    brown: 'border-l-4 border-amber-600 bg-amber-100',
    green: 'border-l-4 border-green-600 bg-green-100',
    blue: 'border-l-4 border-sky-600 bg-sky-100',
    purple: 'border-l-4 border-purple-600 bg-purple-100',
  };
  return (
    <div className={`p-2 my-1 rounded-md text-xs ${colorMap[color]}`}>
      {text}
    </div>
  );
}