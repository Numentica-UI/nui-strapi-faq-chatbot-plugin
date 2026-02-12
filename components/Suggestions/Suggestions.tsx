"use client";

import React, { useState, useEffect } from "react";
import { SuggestionsProps } from "../../types/types";

const Suggestions = ({
  strapiUrl,
  onSelectQuestion,
  variant,
}: SuggestionsProps) => {
  const [questions, setQuestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    fetch(`${strapiUrl}/api/chat-bot/suggested-questions`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data.suggestedQuestions || []);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Suggestions fetch failed", err);
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [strapiUrl]);

  if (isLoading && questions.length === 0) {
    return (
      <div className="flex justify-center p-4 opacity-50 text-xs italic">
        Loading suggestions...
      </div>
    );
  }

  if (variant === "floating") {
    return (
      <div className="flex flex-wrap justify-center items-center gap-6 px-4 pt-10 min-h-[200px]">
        {questions.map((q, index) => (
          <button
            key={`float-${index}-${q}`}
            onClick={() => onSelectQuestion(q)}
            className="bg-white border border-[var(--cb-secondary)] px-6 py-3 rounded-lg shadow-lg text-sm font-medium text-gray-700 hover:shadow-xl hover:scale-105 transition-all active:scale-95 cursor-pointer"
            style={{
              boxShadow: `0 10px 15px -3px rgba(var(--cb-secondary-rgb, 0, 0, 0), 0.1)`,
            }}
          >
            <div className="flex items-center gap-2">
              <span>{q}</span>
            </div>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar justify-start sm:justify-center py-2">
      {questions.map((q, index) => (
        <button
          key={`list-${index}-${q}`}
          onClick={() => onSelectQuestion(q)}
          className="whitespace-nowrap border border-gray-200 px-4 py-1.5 rounded-lg text-xs text-gray-600 hover:bg-gray-50 transition-colors bg-white shadow-sm"
        >
          {q}
        </button>
      ))}
    </div>
  );
};

export default Suggestions;
