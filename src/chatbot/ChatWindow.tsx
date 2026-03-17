"use client";

import ChatHeader from "../ChatHeader/ChatHeader";
import ChatInput from "../ChatInput/ChatInput";
import ChatMessages from "./ChatMessages";
import Suggestions from "../Suggestions/Suggestions";
import { Message, CardRegistryItem, ChatTheming } from "../types/types";
import { mergeClasses } from "../utils/classUtils";
import "./chatWindow.css";

interface Props {
  isExpanded: boolean;
  setIsExpanded: (v: boolean) => void;
  messages: Message[];
  scrollRef: React.RefObject<HTMLDivElement>;
  sendMessage: (textOverride?: string) => void;
  strapiUrl: string;
  resolvedRegistry: CardRegistryItem[];
  input: string;
  setInput: (v: string) => void;
  isLoading: boolean;
  title?: string;
  theming?: ChatTheming;
}

const ChatWindow = ({
  isExpanded,
  setIsExpanded,
  messages,
  scrollRef,
  sendMessage,
  strapiUrl,
  resolvedRegistry,
  input,
  setInput,
  isLoading,
  title,
  theming,
}: Props) => {
  const containerClasses = mergeClasses(
    `chat-window ${isExpanded ? "chat-window-open" : "chat-window-closed"}`,
    theming?.container,
  );

  return (
    <div className={containerClasses} style={theming?.containerStyle}>
      <div className="chat-window-header">
        <ChatHeader
          title={title}
          onClose={() => setIsExpanded(false)}
          theming={theming}
          strapiUrl={strapiUrl}
        />
      </div>

      <ChatMessages
        messages={messages}
        scrollRef={scrollRef}
        resolvedRegistry={resolvedRegistry}
        theming={theming}
        title={title}
      />

      <div className="chat-window-footer">
        <div className="chat-window-suggestions">
          <Suggestions
            onSelectQuestion={sendMessage}
            strapiUrl={strapiUrl}
            variant="floating"
            theming={theming}
          />
        </div>

        <ChatInput
          input={input}
          onInputChange={setInput}
          onSendMessage={sendMessage}
          isLoading={isLoading}
          theming={theming}
        />

        <div className="chat-window-powered">
          <span className="chat-powered-text">
            Talk to a human · Privacy policy
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
