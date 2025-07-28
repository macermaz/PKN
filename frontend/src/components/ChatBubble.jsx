import React from 'react';

export default function ChatBubble({ text, isUser, color }) {
  const getColorClass = (color) => {
    switch (color) {
      case 'brown': return 'border-l-4 border-amber-600';
      case 'green': return 'border-l-4 border-green-600';
      case 'blue': return 'border-l-4 border-blue-600';
      case 'purple': return 'border-l-4 border-purple-600';
      default: return '';
    }
  };

  return (
    <div
      className={`my-2 max-w-xs md:max-w-md px-4 py-2 rounded-xl text-sm ${
        isUser
          ? 'bg-[var(--bubble-user)] text-white self-end ml-auto'
          : `bg-[var(--bubble-patient)] text-black self-start mr-auto ${getColorClass(color)}`
      }`}
    >
      {text}
    </div>
  );
}