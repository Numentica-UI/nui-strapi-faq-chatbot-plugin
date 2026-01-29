import React from "react";
import { Message } from "../../types/types";
import { CARD_REGISTRY } from "../../registry/CardRegistry";

type MessageBubbleProps = {
  message: Message;
};

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const getCardComponent = (record: any) => {
    const collectionId = record.__collectionUid
      ?.split(".")
      .pop()
      ?.toLowerCase();
    const match = CARD_REGISTRY.find((item) => item.id === collectionId);
    return match
      ? match.component
      : CARD_REGISTRY.find((i) => i.id === "default")?.component;
  };

  const CardToRender = message.record ? getCardComponent(message.record) : null;

  return (
    <div
      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
    >
      {CardToRender && message.record ? (
        <div className="flex flex-col gap-2">
          <CardToRender record={message.record} />
        </div>
      ) : (
        <div
          className={`max-w-[85%] text-sm p-4 shadow-sm break-words transition-all ${
            message.role === "user"
              ? "bg-blue-600 text-white rounded-2xl rounded-tr-none"
              : "bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-tl-none"
          }`}
        >
          <p className="font-bold text-[10px] uppercase opacity-60 mb-1">
            {message.role === "user" ? "You" : "Bot"}
          </p>
          {message.content}
          {message.loading && <span className="animate-pulse ml-1">...</span>}
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
