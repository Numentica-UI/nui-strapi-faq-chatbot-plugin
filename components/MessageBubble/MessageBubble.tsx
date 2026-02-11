import React from "react";
import { Message, CardRegistryItem } from "../../types/types";

type MessageBubbleProps = {
  message: Message;
  cardRegistry: CardRegistryItem[];
};

const MessageBubble = ({ message, cardRegistry }: MessageBubbleProps) => {
  const getCardComponent = (record: any) => {
    const collectionId = record.__collectionUid
      ?.split(".")
      .pop()
      ?.toLowerCase();
    const match = cardRegistry.find((item) => item.id === collectionId);
    return match || cardRegistry.find((i) => i.id === "default");
  };

  const CardToRender = message.record
    ? getCardComponent(message.record)?.component
    : null;

  return (
    <div
      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
    >
      {CardToRender && message.record ? (
        <CardToRender record={message.record} />
      ) : (
        <div
          className={`max-w-[85%] p-4 text-sm ${message.role === "user" ? "bg-blue-600 text-white" : "bg-white border"}`}
        >
          {message.content}
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
