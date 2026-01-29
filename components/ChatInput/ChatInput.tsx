import React from "react";

type ChatInputProps = {
  input: string;
  onInputChange: (value: string) => void;
  onSendMessage: () => void;
  isLoading: boolean;
};

const ChatInput = ({
  input,
  onInputChange,
  onSendMessage,
  isLoading,
}: ChatInputProps) => (
  <div className="border-t p-4 bg-gray-50 rounded-b-2xl">
    <div className="flex items-center gap-2 rounded-xl shadow-md border border-gray-200 px-4 py-1 bg-white focus-within:ring-2 ring-blue-100 transition-all">
      <input
        className="flex-1 text-sm outline-none bg-transparent py-3"
        placeholder="Type your question..."
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSendMessage()}
        disabled={isLoading}
      />
      <button
        onClick={onSendMessage}
        disabled={isLoading || !input.trim()}
        className="text-gray-400 hover:text-blue-600 transition-colors p-2"
      >
        {isLoading ? <span className="animate-spin block">⏳</span> : "🎙️"}
      </button>
    </div>
  </div>
);

export default ChatInput;
