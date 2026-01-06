"use client";

import { useEffect, useRef } from "react";
import DealCard from "./DealCard";
import { Message } from "./chatbot";

type Props = {
  messages: Message[];
  loading: boolean;
};

export default function ChatMessages({ messages, loading }: Props) {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
      {messages.map((msg) => {
        // Deal card
        if (msg.type === "deal") {
          return <DealCard key={msg.id} deal={msg.deal} />;
        }

        // User question
        if (msg.role === "user") {
          return (
            <div key={msg.id} className="text-xl text-black">
              <span className="font-medium text-black">You asked:</span>{" "}
              {msg.content}
            </div>
          );
        }

        // Assistant answer
        return (
          <div key={msg.id} className="text-sm text-gray-800 leading-relaxed">
            {msg.content}
          </div>
        );
      })}

      {loading && <div className="text-sm text-gray-400">Typing…</div>}

      <div ref={endRef} />
    </div>
  );
}
