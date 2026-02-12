"use client";

import React from "react";
import { ICONS } from "../utils/Icons/Icon";

const ChatHeader = ({
  onClose,
  title,
}: {
  onClose: () => void;
  title?: string;
}) => (
  <header className="flex items-center justify-between px-6 py-4 sticky top-0 z-10">
    <div className="flex items-center gap-3">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm"
        style={{
          background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
        }}
        aria-hidden="true"
      >
        <ICONS.Bot size={18} />
      </div>
      <div className="flex flex-col">
        <span className="font-semibold text-gray-900 text-sm leading-none">
          {title || "Numentica-UI AI Assistant"}
        </span>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <button
        onClick={onClose}
        className="p-1.5 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors duration-200"
        aria-label="Close chat"
      >
        <ICONS.X size={20} />
      </button>
    </div>
  </header>
);

export default ChatHeader;
