"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, X } from "lucide-react";
import ChatHeader from "../ChatHeader/ChatHeader";
import ChatInput from "../ChatInput/ChatInput";
import MessageBubble from "../MessageBubble/MessageBubble";
import Suggestions from "../Suggestions/Suggestions";
import { Message, CardRegistryItem } from "../../types/types";

type ChatBotProps = {
  strapiUrl: string;
  cardRegistry: CardRegistryItem[];
};

const ChatBot = ({ strapiUrl, cardRegistry }: ChatBotProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const sendMessage = async (textOverride?: string) => {
    const messageText = textOverride || input;
    if (!messageText.trim()) return;

    setIsExpanded(true);
    setInput("");
    setIsLoading(true);

    const userMsg: Message = {
      role: "user",
      content: messageText,
      id: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);

    const assistantId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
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
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) return;

      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        for (const line of chunk.split("\n")) {
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.replace("data: ", "").trim();
          if (jsonStr === "END") continue;
          try {
            const data = JSON.parse(jsonStr);
            if (data.type === "token") {
              buffer += data.value;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: buffer, loading: false }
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
                        content: data.answer || buffer,
                        loading: false,
                      }
                    : m,
                ),
              );
            }
          } catch {}
        }
      }
    } catch (err) {
      console.error("Chat Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* 1. FLOATING ICON BUTTON */}
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="group relative w-16 h-16 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-blue-500/40 hover:scale-110 transition-all duration-300"
        >
          <MessageCircle
            size={30}
            className="group-hover:rotate-12 transition-transform"
          />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full animate-bounce"></span>
        </button>
      )}

      {/* 2. EXPANDED GLASS CHAT */}
      {isExpanded && (
        <div
          className="relative w-[400px] sm:w-[450px] h-[650px] max-h-[85vh] flex flex-col 
                        bg-white/70 backdrop-blur-2xl 
                        border border-white/40 rounded-[2rem] 
                        shadow-[0_20px_50px_rgba(0,0,0,0.15)] 
                        overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-500"
        >
          {/* Header with glass effect */}
          <div className="z-20 bg-white/40 backdrop-blur-md border-b border-white/20">
            <ChatHeader onClose={() => setIsExpanded(false)} />
          </div>

          {/* Messages area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-auto py-50 space-y-auto pb-auto scrollbar-hide bg-white"
          >
            {messages.length === 0 && (
              <div className="mt-auto animate-in fade-in slide-in-from-top-4 duration-700">
                <Suggestions
                  strapiUrl={strapiUrl}
                  onSelectQuestion={sendMessage}
                  variant="floating"
                />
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

          {/* Input Area clamped to bottom with glass effect */}
          <div className="absolute bottom-0 left-0 w-full bg-white/40 backdrop-blur-xl border-t border-white/20 p-4">
            <div className="relative group">
              <ChatInput
                input={input}
                onInputChange={setInput}
                onSendMessage={sendMessage}
                onFocus={() => {}}
                isLoading={isLoading}
                variant="expanded"
              />
            </div>

            <div className="text-center pt-auto">
              <span className="text-xs font-medium tracking-wide text-gray-400 ">
                Powered by{" "}
                <a
                  href="https://numentica-ui.com"
                  className="text-blue-500/70 hover:text-lg text-blue-500 transition-all"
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
