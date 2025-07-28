import React, { useState } from 'react';

export default function QuestionInput({ onSend, disabled }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-2 border-t">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe tu pregunta..."
        disabled={disabled}
        className="flex-1 px-3 py-2 border rounded-md"
      />
      <button
        type="submit"
        disabled={disabled}
        className="px-4 py-2 bg-[var(--primary)] text-white rounded-md"
      >
        Enviar
      </button>
    </form>
  );
}