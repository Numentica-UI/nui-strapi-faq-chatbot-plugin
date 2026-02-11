import React, { useState, useEffect } from "react";

type SuggestionsProps = {
  strapiUrl: string;
  onSelectQuestion: (question: string) => void;
};

const Suggestions = ({ strapiUrl, onSelectQuestion }: SuggestionsProps) => {
  const [questions, setQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetching from your provided endpoint
    fetch(`${strapiUrl}/api/chat-bot/suggested-questions`)
      .then((res) => res.json())
      .then((data) => {
        // Accessing the suggestedQuestions array from your JSON structure
        setQuestions(data.suggestedQuestions || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load suggestions:", err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="p-4 text-xs text-gray-400">Loading suggestions...</div>
    );
  if (questions.length === 0) return null;

  return (
    <div className="p-4 space-y-3 animate-in fade-in duration-700">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
        Suggested Questions
      </p>
      {questions.map((q) => (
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
};

export default Suggestions;
