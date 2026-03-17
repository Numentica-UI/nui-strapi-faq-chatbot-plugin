"use client";

import React, { useRef, useEffect } from "react";
import { ICONS } from "../utils/Icons/Icon";
import { ChatInputProps } from "../types/types";
import { mergeClasses } from "../utils/classUtils";
import "./chatInput.css";

const ChatInput = ({
  input,
  onInputChange,
  onSendMessage,
  isLoading,
  theming,
}: ChatInputProps) => {
  const dynamicBackground =
    theming?.showGradient === false
      ? `var(--cb-primary)`
      : `linear-gradient(135deg, var(--cb-primary) 0%, var(--cb-secondary) 100%)`;
  const inputRef = useRef<HTMLInputElement>(null);

  const defaultInputClasses = "chat-input-container";
  const inputClasses = mergeClasses(defaultInputClasses, theming?.input);

  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleSend();
    }
  };

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage();
    }
  };

  return (
    <div className="chat-input-outer">
      <div className="chat-input-wrap">
        <div className="chat-input-row">
          <div
            className={inputClasses}
            style={{ ...theming?.inputStyle, borderRadius: "9999px" }}
          >
            <div className="chat-input-inner">
              <input
                ref={inputRef}
                type="text"
                className="chat-input-field"
                placeholder={
                  isLoading ? "AI is thinking..." : "Type a message..."
                }
                value={input}
                onChange={(e) => onInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                aria-label="User message"
              />
            </div>
          </div>

          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            style={{ background: dynamicBackground }}
            className="chat-input-send-btn"
            aria-label="Send message"
          >
            {isLoading ? (
              <div className="chat-input-spinner" />
            ) : (
              <ICONS.Send className="chat-input-send-icon" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
