"use client";

import React from "react";
import { X, Bot } from "lucide-react"; // Using Lucide for a cleaner look

const ChatHeader = ({ onClose }: { onClose: () => void }) => (
  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
    <div className="flex items-center gap-3">
      {/* Icon Container */}
      <div className="relative">
        <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full flex items-center justify-center text-white shadow-sm">
          <Bot size={18} />
        </div>
        {/* Green Online Status Dot */}
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
      </div>

      <div className="flex flex-col">
        <span className="font-semibold text-gray-900 text-sm leading-none">
          Numentica AI Assistant
        </span>
        <span className="text-[11px] text-gray-400 mt-1">Always active</span>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <button
        onClick={onClose}
        className="p-1.5 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors duration-200"
        aria-label="Close chat"
      >
        <X size={20} />
      </button>
    </div>
  </div>
);

export default ChatHeader;
