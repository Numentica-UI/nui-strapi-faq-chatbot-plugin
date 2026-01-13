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
  | {
      id: string;
      role: "user" | "assistant";
      type: "text";
      content: string;
    }
  | {
      id: string;
      role: "assistant";
      type: "deal";
      deal: Deal;
    };

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    setLoading(true);

    // Add user message
    setMessages((prev) => [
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
          body: JSON.stringify({
            question: text,
            conversationId,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("API error");
      }

      const data = await res.json();

      // Save conversationId for follow-ups
      if (data.conversationId) {
        setConversationId(data.conversationId);
      }

      // Assistant text response
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          type: "text",
          content: data.answer,
        },
      ]);

      // Deal card (if available)
      if (data.deal) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            type: "deal",
            deal: data.deal,
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          type: "text",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed w-[550px] h-[600px] rounded-2xl shadow-2xl flex flex-col bg-white">
      <ChatHeader />

      {messages.length === 0 && <SuggestedQuestions onSelect={sendMessage} />}

      <ChatMessages messages={messages} loading={loading} />
      <ChatInput onSend={sendMessage} disabled={loading} />
    </div>
  );
}
