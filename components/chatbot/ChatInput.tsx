"use client";

import { useState } from "react";

type Props = {
  onSend: (message: string) => void;
  disabled?: boolean;
};

export default function ChatInput({ onSend, disabled }: Props) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="border-t p-3 bg-gray-50 rounded-b-2xl">
      <div className="flex items-center gap-2 rounded-lg shadow-md border border-gray-200  px-5 py-3 bg-white">
        <input
          className="flex-1 text-sm outline-none"
          placeholder="Type your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          disabled={disabled}
        />
        <button
          onClick={handleSend}
          disabled={disabled}
          className="text-gray-500 hover:text-gray-700"
        >
          | 🎙️
        </button>
      </div>
    </div>
  );
}
