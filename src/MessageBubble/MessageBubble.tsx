"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Message,
  CardRegistryItem,
  CustomRecord,
  MessageBubbleProps,
} from "../types/types";

import "./messageBubble.css";

const MessageBubble = ({
  message,
  cardRegistry,
  themeStyles,
  theming,
  title,
}: MessageBubbleProps) => {
  const messageTime = new Date()
    .toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase();

  const getCardComponent = (
    record: CustomRecord,
  ): CardRegistryItem | undefined => {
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

  const defaultUserBubbleStyle: React.CSSProperties = {
    background:
      theming?.showGradient === false
        ? "#3B82F6"
        : "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)",
  };

  // CARD ITEMS
  if (message.items?.items?.length) {
    const collectionId =
      message.items.cardStyle?.toLowerCase() ||
      message.items.collection?.toLowerCase() ||
      message.items.title?.toLowerCase();

    const card = cardRegistry.find((c) => c.id === collectionId);
    const CardComponent = card?.component;

    return (
      <div className="mb-card-container">
        {message.content && (
          <div className="mb-card-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        {CardComponent &&
          message.items.items.map((item: any, idx: number) => (
            <CardComponent key={idx} items={item} style={themeStyles} />
          ))}
      </div>
    );
  }

  return (
    <div
      className={`mb-row ${
        message.role === "user" ? "mb-row-user" : "mb-row-assistant"
      }`}
    >
      {CardToRender && message.record ? (
        <div className="mb-card-wrapper">
          <CardToRender record={message.record} style={themeStyles} />
        </div>
      ) : (
        <div
          style={
            message.role === "user"
              ? { ...defaultUserBubbleStyle, ...theming?.userBubbleStyle }
              : {}
          }
          className={`mb-bubble ${
            message.role === "user" ? "mb-bubble-user" : "mb-bubble-assistant"
          }`}
        >
          {message.loading && !message.content ? (
            <div className="mb-typing">
              <span className="mb-dot mb-dot-1"></span>
              <span className="mb-dot mb-dot-2"></span>
              <span className="mb-dot mb-dot-3"></span>
            </div>
          ) : (
            <div className="mb-content-wrapper">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content || ""}
              </ReactMarkdown>
            </div>
          )}
        </div>
      )}

      {message.role === "assistant" && !CardToRender && (
        <div className="mb-assistant-meta">
          <span
            className="mb-assistant-avatar"
            style={{
              background:
                theming?.showGradient === false
                  ? "#3B82F6"
                  : "linear-gradient(135deg, var(--cb-primary), var(--cb-secondary))",
            }}
          >
            {title?.charAt(0)?.toUpperCase()}
          </span>

          <span className="mb-assistant-time">{messageTime}</span>
        </div>
      )}

      {message.role === "user" && !CardToRender && (
        <div className="mb-user-meta">
          <span className="mb-user-time">{messageTime}</span>

          <span className="mb-user-tick" aria-label="Delivered">
            ✓✓
          </span>
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
