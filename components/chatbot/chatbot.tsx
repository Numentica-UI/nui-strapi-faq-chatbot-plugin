"use client";

import { useState } from "react";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";

export type Deal = {
  origin?: string;
  destination?: string;
  fare?: string | number;
  description?: string;
  imageUrl?: string;
};

export type Message =
  | { id: string; type: "text"; content: string }
  | { id: string; type: "deal"; deal: Deal };

type ApiResponse = {
  answer: string;
  deal: Deal | null;
};

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    setLoading(true);

    // ✅ SHOW USER QUESTION
    setMessages((prev): Message[] => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "user",
        type: "text",
        content: text,
      },
    ]);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/faq/chatbot`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: text }),
        }
      );

      const data = await res.json();

      // Assistant answer
      setMessages((prev): Message[] => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          type: "text",
          content: data.answer,
        },
      ]);

      // Deal
      if (data.deal !== null) {
        setMessages((prev): Message[] => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            type: "deal",
            deal: data.deal,
          },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed  w-[500px] h-[550px] rounded-2xl  shadow-2xl flex flex-col">
      <ChatHeader />

      {messages.length === 0 && <SuggestedQuestions onSelect={sendMessage} />}

      <ChatMessages messages={messages} loading={loading} />
      <ChatInput onSend={sendMessage} disabled={loading} />
    </div>
  );
}
