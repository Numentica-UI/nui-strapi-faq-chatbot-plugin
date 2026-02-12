import React from "react";
import { FiSend, FiMic } from "react-icons/fi";

type ChatInputProps = {
  input: string;
  onInputChange: (value: string) => void;
  onSendMessage: () => void;
  isLoading: boolean;
  variant?: "glass" | "classic";
};

const ChatInput = ({
  input,
  onInputChange,
  onSendMessage,
  isLoading,
  variant = "classic",
}: ChatInputProps) => {
  const isGlass = variant === "glass";

  return (
    <div className={`${isGlass ? "p-8" : "p-4"} flex justify-center w-full`}>
      <div className="relative group w-full max-w-2xl">
        <div className="absolute -inset-[3px] bg-gradient-to-r from-cyan-400/40 via-purple-400/30 to-cyan-400/40 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-700 animate-pulse"></div>
        <div className="absolute -inset-[1px] bg-gradient-to-r from-cyan-400/60 via-purple-400/50 to-cyan-400/60 rounded-2xl blur-sm group-hover:blur-none transition-all duration-500"></div>
        <div
          className={`relative flex items-center gap-2 px-6 py-1 transition-all duration-500 w-full
          ${
            isGlass
              ? "bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-2xl"
              : "bg-white rounded-2xl border border-zinc-200 shadow-lg"
          } focus-within:border-cyan-500/60`}
        >
          <div className="relative flex w-full items-center gap-2">
            <input
              className="flex-1 text-base outline-none bg-transparent py-2 placeholder-zinc-400 text-zinc-800"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSendMessage()}
              disabled={isLoading}
            />

            <div className="flex items-center gap-3">
              <FiMic className="text-md text-cyan-600 text-cyan-600 hover:text-cyan-500 transition-all transform active:scale-95 disabled:opacity-40 " />

              <button
                onClick={onSendMessage}
                disabled={isLoading || !input.trim()}
                className="text-cyan-600 hover:text-cyan-500 transition-all transform active:scale-95 disabled:opacity-40"
              >
                {isLoading ? (
                  <div className="h-6 w-6 border-2 border-cyan-500 border-t-transparent animate-spin rounded-full" />
                ) : (
                  <FiSend className="text-md " />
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
