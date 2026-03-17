"use client";

import React, { useEffect, useState } from "react";
import { ICONS } from "../utils/Icons/Icon";
import { ChatTheming } from "../types/types";
import { mergeClasses } from "../utils/classUtils";
import "./chatHeader.css";

const ChatHeader = ({
  onClose,
  title,
  theming,
  strapiUrl,
}: {
  onClose: () => void;
  title?: string;
  theming?: ChatTheming;
  strapiUrl?: string;
}) => {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!strapiUrl) return;

    const fetchLogo = async () => {
      try {
        const res = await fetch(
          `${strapiUrl}/api/faq-ai-bot/suggestion-and-logo`,
        );
        const data = await res.json();
        if (data?.logoUrl) {
          setLogoUrl(`${strapiUrl}${data.logoUrl}`);
        }
      } catch (err) {
        console.error("Failed to fetch logo", err);
      }
    };

    fetchLogo();
  }, [strapiUrl]);

  const defaultHeaderClasses = "chat-header";
  const headerClasses = mergeClasses(defaultHeaderClasses, theming?.header);

  return (
    <header className={headerClasses} style={theming?.headerStyle}>
      <div className="chat-header-left">
        <div className="chat-header-logo-placeholder">
          {title?.charAt(0)?.toUpperCase()}
        </div>
        <div className="chat-header-title-wrap">
          <div className="chat-header-title-row">
            <span className="chat-header-title">{title}</span>
            {/* <span className="chat-header-badge">{title || "Assistant"}</span> */}
          </div>
          {/* <span className="chat-header-status">
            <span className="chat-header-status-dot" />
            Online · usually replies instantly
          </span> */}
        </div>
      </div>

      <div className="chat-header-actions">
        <button
          onClick={onClose}
          className="chat-header-close-btn"
          aria-label="Close chat"
        >
          <ICONS.X size={20} />
        </button>
      </div>
    </header>
  );
};

export default ChatHeader;
