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
  const [context, setContext] = useState<any>(null);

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
            context, // IMPORTANT
          }),
        }
      );

      if (!res.body) throw new Error("No stream");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessageId = crypto.randomUUID();

      // Prepare empty assistant message
      setMessages((prev) => [
        ...prev,
        {
          id: assistantMessageId,
          role: "assistant",
          type: "text",
          content: "",
        },
      ]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const events = chunk.split("\n\n").filter(Boolean);

        for (const event of events) {
          if (!event.startsWith("data:")) continue;

          const payload = event.replace("data:", "").trim();

          if (payload === "[DONE]") {
            setLoading(false);
            return;
          }

          let parsed;
          try {
            parsed = JSON.parse(payload);
          } catch {
            // streamed text chunk
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMessageId
                  ? { ...m, content: m.content + payload }
                  : m
              )
            );
            continue;
          }

          // CONTEXT UPDATE
          if (parsed.type === "context") {
            setContext(parsed.context);
          }

          // REALTIME DATA (flights/hotels/bookings)
          if (parsed.type === "realtime_data") {
            parsed.data.forEach((item: any) => {
              setMessages((prev) => [
                ...prev,
                {
                  id: crypto.randomUUID(),
                  role: "assistant",
                  type: "deal",
                  deal: item,
                },
              ]);
            });
          }
        }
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
    <div className="fixed w-[550px] h-[600px] rounded-2xl shadow-2xl flex flex-col">
      <ChatHeader />

      {messages.length === 0 && <SuggestedQuestions onSelect={sendMessage} />}

      <ChatMessages messages={messages} loading={loading} />
      <ChatInput onSend={sendMessage} disabled={loading} />
    </div>
  );
}
