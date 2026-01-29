import React from "react";
import { SUGGESTED_QUESTIONS } from "../../types/types";

type SuggestionsProps = {
  onSelectQuestion: (question: string) => void;
};

const Suggestions = ({ onSelectQuestion }: SuggestionsProps) => (
  <div className="p-4 space-y-3 animate-in fade-in duration-700">
    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
      Suggested Questions
    </p>
    {SUGGESTED_QUESTIONS.map((q) => (
      <button
        key={q}
        onClick={() => onSelectQuestion(q)}
        className="w-full flex items-center justify-between rounded-xl px-4 py-4 text-sm font-medium hover:bg-blue-50 bg-white shadow-sm border border-gray-100 text-gray-800 transition-all hover:border-blue-200 group"
      >
        {q}
        <span className="text-blue-500 group-hover:translate-x-1 transition-transform">
          ›
        </span>
      </button>
    ))}
  </div>
);

export default Suggestions;
