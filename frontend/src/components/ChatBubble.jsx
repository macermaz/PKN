import React from 'react';

export default function ChatBubble({ text, isUser, color, isTyping }) {
  const getColorClass = (color) => {
    switch (color) {
      case 'brown': return 'border-l-4 border-amber-600';
      case 'green': return 'border-l-4 border-green-600';
      case 'blue': return 'border-l-4 border-blue-600';
      case 'purple': return 'border-l-4 border-purple-600';
      case 'gray': return 'border-l-4 border-yellow-500';
      default: return '';
    }
  };

  if (isTyping) {
    return (
      <div className="my-2 max-w-xs md:max-w-md px-4 py-2 rounded-xl bg-white text-black self-start mr-auto border-l-4 border-yellow-500">
        <div className="flex items-center space-x-2">
          <span className="animate-pulse">Escribiendo</span>
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }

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
