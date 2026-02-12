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

      let fullContent = "";
      let displayedContent = "";
      let tokenQueue: string[] = [];

      const displayInterval = setInterval(() => {
        if (tokenQueue.length > 0) {
          const nextChar = tokenQueue.shift();
          displayedContent += nextChar;

          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: displayedContent, loading: false }
                : m,
            ),
          );
        }
      }, 30);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.replace("data: ", "").trim();
          if (jsonStr === "END") {
            setIsLoading(false);
            continue;
          }

          try {
            const data = JSON.parse(jsonStr);
            if (data.type === "token") {
              const chars = data.value.split("");
              tokenQueue.push(...chars);
            } else if (data.type === "record") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, record: data.record, loading: false }
                    : m,
                ),
              );
            }
          } catch (e) {}
        }
      }

      const checkFinished = setInterval(() => {
        if (tokenQueue.length === 0) {
          clearInterval(displayInterval);
          clearInterval(checkFinished);
        }
      }, 100);
    } catch (err: any) {
      if (err.name !== "AbortError") console.error("Chat Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end font-sans"
      style={themeStyles}
    >
      {/* Floating Button with Smooth Hide */}
      <div
        onClick={() => setIsExpanded(true)}
        className={`relative w-16 h-16 sm:w-20 h-20 group cursor-pointer transition-all duration-500 ease-in-out
          ${isExpanded ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100 hover:scale-110"}`}
      >
        <div className="seamless-border relative h-full w-full rounded-full overflow-hidden shadow-2xl">
          <div className="absolute inset-0 m-auto w-[85%] h-[85%] z-10 rounded-full flex items-center justify-center text-white overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary))`,
              }}
            />
            <ICONS.MessageCircle
              size={30}
              className="relative z-20 group-hover:rotate-12 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* Main Chat Window with Friend's Transition Logic */}
      <div
        className={`
          relative flex flex-col bg-white border border-white/40 rounded-[2rem] shadow-2xl overflow-hidden
          transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) origin-bottom-right
          w-[90vw] sm:w-[450px]
          ${isExpanded ? "h-[70vh] sm:h-[650px] opacity-100 scale-100 translate-y-0" : "h-0 opacity-0 scale-95 translate-y-10 pointer-events-none"}
          max-h-[800px]
        `}
      >
        <div className="flex-none z-20 bg-white/60 backdrop-blur-md border-b border-white/20">
          <ChatHeader title={title} onClose={() => setIsExpanded(false)} />
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-transparent no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center min-h-full text-center space-y-6">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl animate-[float_4s_ease-in-out_infinite]"
                style={{
                  background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
                }}
              >
                <ICONS.MessageCircle size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black tracking-tight">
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
    </div>
  );
};

export default ChatBot;
