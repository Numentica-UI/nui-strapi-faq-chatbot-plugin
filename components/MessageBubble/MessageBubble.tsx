"use client";

import React from "react";
import {
  Message,
  CardRegistryItem,
  CustomRecord,
  MessageBubbleProps,
} from "../../types/types";

const MessageBubble = ({
  message,
  cardRegistry,
  themeStyles,
}: MessageBubbleProps) => {
  const getCardComponent = (
    record: CustomRecord,
  ): CardRegistryItem | undefined => {
    // Added optional chaining and a tighter fallback to prevent split errors
    const collectionId = record?.__collectionUid
      ?.split(".")
      .pop()
      ?.toLowerCase();

    return (
      cardRegistry.find((item) => item.id === collectionId) ||
      cardRegistry.find((i) => i.id === "default")
    );
  };

  const CardToRender = message.record
    ? getCardComponent(message.record)?.component
    : null;

  return (
    <div
      className={`flex w-full ${message.role === "user" ? "justify-end" : "justify-start"}`}
    >
      {CardToRender && message.record ? (
        <div className="max-w-[90%] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <CardToRender record={message.record} style={themeStyles} />
        </div>
      ) : (
        <div
          style={
            message.role === "user"
              ? {
                  background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
                }
              : {}
          }
          className={`max-w-[85%] p-4 text-sm rounded-2xl shadow-sm transition-all animate-in fade-in slide-in-from-bottom-2 duration-300 ${
            message.role === "user"
              ? "text-white rounded-tr-none"
              : "bg-gray-100 text-zinc-800 rounded-tl-none"
          } whitespace-pre-wrap break-words`}
        >
          {message.loading && !message.content ? (
            <div className="flex gap-1 py-1 px-2">
              <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce"></span>
            </div>
          ) : (
            message.content
          )}
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
