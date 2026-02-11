"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const sendMessage = async (textOverride?: string) => {
    const messageText = textOverride || input;
    if (!messageText.trim()) return;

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
            setMessages((prev) => {
              const newMsgs = [...prev];
              const idx = newMsgs.findIndex((m) => m.id === assistantId);
              if (idx === -1) return prev;

              if (data.type === "token") {
                newMsgs[idx].content += data.value;
                newMsgs[idx].loading = false;
              } else if (data.type === "record") {
                newMsgs[idx].record = data.record;
                newMsgs[idx].content = data.answer || newMsgs[idx].content;
                newMsgs[idx].loading = false;
              }
              return newMsgs;
            });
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
    <div className="w-[600px] mx-auto h-[650px] flex flex-col border border-gray-200 rounded-2xl shadow-2xl bg-white overflow-hidden my-10">
      <ChatHeader />

      <div ref={scrollRef} className="flex-1 overflow-y-auto bg-gray-50">
        {messages.length === 0 ? (
          <Suggestions strapiUrl={strapiUrl} onSelectQuestion={sendMessage} />
        ) : (
          <div className="px-4 py-6 space-y-6">
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                cardRegistry={cardRegistry}
              />
            ))}
          </div>
        )}
      </div>

      <ChatInput
        input={input}
        onInputChange={setInput}
        onSendMessage={sendMessage}
        isLoading={isLoading}
      />
    </div>
  );
};

export default ChatBot;
