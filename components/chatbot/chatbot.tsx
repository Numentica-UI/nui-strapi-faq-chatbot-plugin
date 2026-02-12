"use client";

import React, { useState, useEffect, useRef } from "react";
import ChatHeader from "../ChatHeader/ChatHeader";
import ChatInput from "../ChatInput/ChatInput";
import MessageBubble from "../MessageBubble/MessageBubble";
import Suggestions from "../Suggestions/Suggestions";
import { Message, CardRegistryItem } from "../../types/types";
import { ICONS } from "../utils/Icons/Icon";
import { ChatBotProps, ChatTheme } from "../../types/types";

const ChatBot = ({ strapiUrl, cardRegistry, theme, title }: ChatBotProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const themeStyles = {
    "--cb-primary": theme?.primary || "#2999d6",
    "--cb-secondary": theme?.secondary || "#179fa3",
    "--cb-accent": theme?.accent || "#07a372",
  } as React.CSSProperties;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  const sendMessage = async (textOverride?: string) => {
    const messageText = textOverride || input;
    if (!messageText.trim()) return;

    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    setIsExpanded(true);
    setInput("");
    setIsLoading(true);

    const userMsg: Message = {
      role: "user",
      content: messageText,
      id: Date.now(),
    };

    const assistantId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        role: "assistant",
        content: "",
        record: null,
        loading: true,
        id: assistantId,
      },
    ]);

    try {
      const response = await fetch(`${strapiUrl}/api/chat-bot/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: messageText }),
        signal: abortControllerRef.current.signal,
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) return;

      let accumulatedContent = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.replace("data: ", "").trim();
          if (jsonStr === "END") continue;

          try {
            const data = JSON.parse(jsonStr);
            if (data.type === "token") {
              accumulatedContent += data.value;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: accumulatedContent, loading: false }
                    : m,
                ),
              );
            } else if (data.type === "record") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        record: data.record,
                        content: data.answer || accumulatedContent,
                        loading: false,
                      }
                    : m,
                ),
              );
            }
          } catch (e) {}
        }
      }
    } catch (err: any) {
      if (err.name !== "AbortError") {
        console.error("Chat Error:", err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end font-sans"
      style={themeStyles}
    >
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-all duration-300"
          style={{
            background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
          }}
        >
          <ICONS.MessageCircle
            size={28}
            className="group-hover:rotate-12 transition-transform"
          />
          <span className="absolute top-0 right-0 w-4 h-4 bg-orange-500 border-2 border-white rounded-full animate-pulse"></span>
        </button>
      )}

      {isExpanded && (
        <div className="flex flex-col bg-white border border-white/40 rounded-[2rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 fade-in duration-500 w-[90vw] sm:w-[450px] h-[70vh] sm:h-[650px] max-h-[800px]">
          <div className="flex-none z-20 bg-white/60 backdrop-blur-md border-b border-white/20">
            <ChatHeader title={title} onClose={() => setIsExpanded(false)} />
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-transparent no-scrollbar"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center min-h-full text-center space-y-6 animate-in fade-in duration-1000">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white mb-2 hover:scale-110 hover:rotate-10 transition-transform"
                  style={{
                    background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
                  }}
                >
                  <ICONS.MessageCircle size={32} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black">
                    How can I help you?
                  </h3>
                  <p className="text-sm text-gray-500 px-10">
                    Select a common question below or type your own.
                  </p>
                </div>
                <div className="w-full">
                  <Suggestions
                    onSelectQuestion={sendMessage}
                    strapiUrl={strapiUrl}
                    variant="floating"
                  />
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                cardRegistry={cardRegistry}
              />
            ))}
          </div>

          <div className="flex-none bg-white p-3 sm:p-4 border-t border-white/20">
            <ChatInput
              input={input}
              onInputChange={setInput}
              onSendMessage={sendMessage}
              isLoading={isLoading}
              variant="expanded"
            />
            <div className="text-center mt-2">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">
                Powered by{" "}
                <a
                  href="https://numentica-ui.com"
                  className="text-gray-400 font-semibold transition-colors hover:text-blue-600"
                >
                  Numentica-UI
                </a>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
