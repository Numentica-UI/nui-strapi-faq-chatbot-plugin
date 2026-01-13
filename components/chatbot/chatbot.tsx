"use client";

import { useState, useRef } from "react";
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

  const tokenQueueRef = useRef<string[]>([]);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const TYPING_SPEED = 25;

  const startTyping = (assistantMessageId: string) => {
    if (typingIntervalRef.current) return;

    typingIntervalRef.current = setInterval(() => {
      const queue = tokenQueueRef.current;

      if (queue.length === 0) {
        clearInterval(typingIntervalRef.current!);
        typingIntervalRef.current = null;
        return;
      }

      const nextToken = queue.shift()!;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? { ...msg, content: msg.content + nextToken }
            : msg
        )
      );
    }, TYPING_SPEED);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    setLoading(true);

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "user",
        type: "text",
        content: text,
      },
    ]);

    const assistantMessageId = crypto.randomUUID();

    setMessages((prev) => [
      ...prev,
      {
        id: assistantMessageId,
        role: "assistant",
        type: "text",
        content: "",
      },
    ]);

    tokenQueueRef.current = [];

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/faq/chatbot`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream",
          },
          body: JSON.stringify({
            question: text,
            conversationId,
          }),
        }
      );

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");

      let localConversationId = conversationId;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n").filter(Boolean);

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;

          const payload = line.replace(/^data:\s*/, "");
          if (payload === "END") continue;

          try {
            const parsed = JSON.parse(payload);

            if (parsed.type === "token") {
              tokenQueueRef.current.push(parsed.value);
              startTyping(assistantMessageId);
            }

            if (parsed.type === "deal") {
              setMessages((prev) => [
                ...prev,
                {
                  id: crypto.randomUUID(),
                  role: "assistant",
                  type: "deal",
                  deal: parsed.deal,
                },
              ]);
            }
            if (parsed.type === "done") {
              localConversationId =
                parsed.conversationId ?? localConversationId;
            }
          } catch (err) {
            console.error("SSE parse error:", err);
          }
        }
      }

      if (localConversationId) setConversationId(localConversationId);
    } catch (err) {
      console.error(err);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content: "Something went wrong. Please try again.",
              }
            : msg
        )
      );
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
