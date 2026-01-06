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
    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 bg-white">
      {messages.map((msg) => {
        // Deal card
        if (msg.type === "deal") {
          return (
            <div key={msg.id} className="flex ">
              <DealCard deal={msg.deal} />
            </div>
          );
        }

        // User question (right aligned)
        if (msg.role === "user") {
          return (
            <div key={msg.id} className="flex justify-end">
              <div className="max-w-[70%] bg-blue-500 text-white text-sm p-3 rounded-lg shadow-md break-words">
                <span className="font-semibold">You: </span>
                {msg.content}
              </div>
            </div>
          );
        }

        // Assistant answer (left aligned)
        return (
          <div key={msg.id} className="flex justify-start">
            <div className="max-w-[70%] bg-white text-sm p-3 rounded-lg shadow-md break-words">
              <span className="font-semibold text-gray-700">Bot: </span>
              {msg.content}
            </div>
          </div>
        );
      })}

      {loading && <div className="text-sm text-gray-400 italic">Typing…</div>}

      <div ref={endRef} />
    </div>
  );
}
