"use client";

import React, { useState, useEffect, useRef } from "react";
import { Message, CardRegistryItem, ChatBotProps } from "../types/types";

import ChatFloatingButton from "../ChatFloatingButton/ChatFloatingButton";
import ChatWindow from "./ChatWindow";
import { mergeClasses } from "../utils/classUtils";
import "./chatbot.css";

const ChatBot = ({
  strapiUrl,
  cardRegistry,
  theme,
  title,
  streamSpeed,
}: ChatBotProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const [resolvedRegistry, setResolvedRegistry] = useState<CardRegistryItem[]>(
    [],
  );

  const scrollRef = useRef<HTMLDivElement>(null!);

  const themeStyles = {
    "--cb-primary": theme?.primaryColor || "#2999d6",
    "--cb-secondary": theme?.secondaryColor || "#179fa3",
    "--cb-accent": theme?.accentColor || theme?.secondaryColor || "#179fa3",
  } as React.CSSProperties;

  useEffect(() => {
    if (cardRegistry.length > 0) {
      setResolvedRegistry(cardRegistry);
    }
  }, [cardRegistry]);

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  const sendMessage = async (textOverride?: string) => {
    const messageText = textOverride || input;
    if (!messageText.trim()) return;

    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    setIsExpanded(true);
    setInput("");
    setIsLoading(true);

    const userMsg: Message = {
      role: "user",
      content: messageText,
      id: Date.now(),
    };

    const assistantId = Date.now() + 1;

    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        role: "assistant",
        content: "",
        items: null,
        loading: true,
        id: assistantId,
      },
    ]);

    try {
      const response = await fetch(`${strapiUrl}/api/faq-ai-bot/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: messageText,
          history: messages
            .slice(-4)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error("No reader available");

      let queue: Array<
        { type: "text"; content: string } | { type: "card"; data: any }
      > = [];
      let networkFinished = false;

      const consumeQueue = async () => {
        while (!networkFinished || queue.length > 0) {
          if (queue.length > 0) {
            const item = queue.shift();

            if (item?.type === "text") {
              if (streamSpeed && streamSpeed > 0) {
                for (const char of item.content) {
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === assistantId
                        ? { ...m, content: m.content + char }
                        : m,
                    ),
                  );
                  await new Promise((r) => setTimeout(r, streamSpeed));
                }
              } else {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + item.content }
                      : m,
                  ),
                );
              }
            } else if (item?.type === "card") {
              try {
                const cardData = item.data;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? {
                          ...m,
                          items: {
                            items: cardData.items,
                            schema: cardData.schema,
                            collection: cardData.title,
                            title: cardData.title,
                            cardStyle: cardData.cardStyle,
                          },
                        }
                      : m,
                  ),
                );
              } catch (e) {
                console.error("Error processing card data:", e);
              }
            }
          } else {
            await new Promise((r) => setTimeout(r, 20));
          }
        }

        setIsLoading(false);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, loading: false } : m,
          ),
        );
      };

      const consumerPromise = consumeQueue();

      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        buffer += chunk;

        const parts = buffer.split("\n\n");
        buffer = parts.pop() || "";

        for (const part of parts) {
          const lines = part.split("\n");
          let eventType = "message";
          let dataBuffer = "";

          for (const line of lines) {
            if (line.startsWith("event:")) {
              eventType = line.slice(6).trim();
            } else if (line.startsWith("data:")) {
              let content = line.slice(5);
              if (content.startsWith(" ")) content = content.slice(1);
              if (content.trim() === "[DONE]" || content.trim() === "[Done]")
                continue;
              dataBuffer += (dataBuffer ? "\n" : "") + content;
            }
          }

          if (eventType === "cards") {
            const cardData = JSON.parse(dataBuffer);
            queue.push({ type: "card", data: cardData });
          } else if (dataBuffer) {
            queue.push({ type: "text", content: dataBuffer });
          }
        }
      }

      networkFinished = true;
      await consumerPromise;
    } catch (err: any) {
      if (err.name !== "AbortError") {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    "I'm sorry, I'm having trouble connecting right now.",
                  loading: false,
                }
              : m,
          ),
        );
      }
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-container" style={themeStyles}>
      <ChatFloatingButton
        isExpanded={isExpanded}
        onOpen={() => setIsExpanded(true)}
        theming={theme}
      />

      <ChatWindow
        isExpanded={isExpanded}
        setIsExpanded={setIsExpanded}
        messages={messages}
        scrollRef={scrollRef}
        sendMessage={sendMessage}
        strapiUrl={strapiUrl}
        resolvedRegistry={resolvedRegistry}
        input={input}
        setInput={setInput}
        isLoading={isLoading}
        title={title}
        theming={theme}
      />
    </div>
  );
};

export default ChatBot;
