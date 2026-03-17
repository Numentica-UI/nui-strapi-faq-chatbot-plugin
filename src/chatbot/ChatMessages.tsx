import { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import MessageBubble from "../MessageBubble/MessageBubble";
import { Message, CardRegistryItem, ChatTheming } from "../types/types";

import "./chatMessages.css";

interface Props {
  messages: Message[];
  scrollRef: React.RefObject<HTMLDivElement>;
  resolvedRegistry: CardRegistryItem[];
  theming?: ChatTheming;
  title?: string;
}

const ChatMessages = ({
  messages,
  scrollRef,
  resolvedRegistry,
  theming,
  title,
}: Props) => {
  const welcomeSubtitle =
    theming?.welcomeDescription ||
    "Hi! I'm Aria, your Harbour Air travel assistant. I'm here to help you book flights, check fees, understand baggage rules, and anything else you need.";

  const welcomeTime = new Date()
    .toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase();

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "auto",
    });
  }, [messages, scrollRef]);

  return (
    <div
      ref={scrollRef}
      className="chat-messages-container"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {messages.length === 0 && (
        <div className="chat-welcome">
          <div className="chat-welcome-message">
            <p className="chat-welcome-subtitle">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {welcomeSubtitle}
              </ReactMarkdown>
            </p>

            <div className="chat-welcome-meta">
              <span
                className="chat-welcome-avatar"
                style={{
                  background:
                    theming?.showGradient === false
                      ? "#3B82F6"
                      : "linear-gradient(135deg, var(--cb-primary), var(--cb-secondary))",
                }}
              >
                {title?.charAt(0)?.toUpperCase()}
              </span>

              <span className="chat-welcome-time">{welcomeTime}</span>
            </div>
          </div>
        </div>
      )}

      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          message={msg}
          cardRegistry={resolvedRegistry}
          themeStyles={
            {
              "--cb-primary": theming?.primaryColor || "#2999d6",
              "--cb-secondary": theming?.secondaryColor || "#179fa3",
              "--cb-accent":
                theming?.accentColor || theming?.secondaryColor || "#179fa3",
            } as React.CSSProperties
          }
          theming={theming}
          title={title}
        />
      ))}
    </div>
  );
};

export default ChatMessages;
