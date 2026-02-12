import React, { useState, useEffect } from "react";

type SuggestionsProps = {
  strapiUrl: string;
  onSelectQuestion: (question: string) => void;
  variant: "floating" | "pills";
};

const Suggestions = ({
  strapiUrl,
  onSelectQuestion,
  variant,
}: SuggestionsProps) => {
  const [questions, setQuestions] = useState<string[]>([]);

  useEffect(() => {
    fetch(`${strapiUrl}/api/chat-bot/suggested-questions`)
      .then((res) => res.json())
      .then((data) => setQuestions(data.suggestedQuestions || []))
      .catch(() => {});
  }, [strapiUrl]);

  if (variant === "floating") {
    return (
      <div className="flex flex-wrap justify-center items-center gap-3 px-4 ">
        {questions.map((q) => (
          <button
            key={q}
            onClick={() => onSelectQuestion(q)}
            className="bg-white justify-center border border-gray-100 px-5 py-1.5 rounded-2xl shadow-sm text-xs font-medium text-gray-700 hover:shadow-md transition-all active:scale-95"
          >
            {q}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar  justify-center">
      {questions.map((q) => (
        <button
          key={q}
          onClick={() => onSelectQuestion(q)}
          className="whitespace-nowrap justify-center border border-gray-200 px-4 py-1.5 rounded-full text-xs text-gray-600 hover:bg-gray-50 transition-colors bg-white"
        >
          {q}
        </button>
      ))}
    </div>
  );
};

export default Suggestions;
