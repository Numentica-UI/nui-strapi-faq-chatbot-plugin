"use client";

import React, { useRef, useEffect } from "react";
import { ICONS } from "../utils/Icons/Icon";
import { ChatInputProps } from "../../types/types";

const ChatInput = ({
  input,
  onInputChange,
  onSendMessage,
  isLoading,
}: ChatInputProps) => {
  const gradient = `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`;
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when the component mounts or loading finishes
  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent sending if composition is happening (mobile/IME)
    // or if the message is empty/loading
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      if (input.trim() && !isLoading) {
        onSendMessage();
      }
    }
  };

  return (
    <div className="p-4 flex justify-center w-full">
      <div className="relative group w-full max-w-2xl">
        <div
          style={{ background: gradient }}
          className="absolute -inset-[3px] rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"
        />
        <div
          style={{ background: gradient }}
          className="absolute -inset-[1px] rounded-2xl blur-sm group-hover:blur-none transition-all duration-500"
        />

        <div className="relative flex items-center bg-white rounded-2xl border border-zinc-200 shadow-lg w-full">
          <div className="relative flex w-full items-center px-6 py-1">
            <input
              ref={inputRef}
              type="text"
              className="flex-1 text-base outline-none py-3 text-zinc-800 bg-transparent"
              placeholder={isLoading ? "AI is thinking..." : "Ask anything..."}
              value={input}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              aria-label="User message"
            />
            <div className="absolute -right-3 flex items-center justify-center">
              <button
                onClick={onSendMessage}
                disabled={isLoading || !input.trim()}
                style={{ background: gradient }}
                className="relative z-20 flex items-center justify-center h-14 w-14 rounded-full border-4 border-white text-white shadow-lg transition-all transform active:scale-90 enabled:hover:scale-110 enabled:hover:rotate-12 disabled:opacity-80 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                {isLoading ? (
                  <div className="h-5 w-5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                ) : (
                  <ICONS.Send className="text-xl" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
