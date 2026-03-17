"use client";

import React, { useState, useEffect } from "react";
import { SuggestionsProps } from "../types/types";
import "./suggestions.css";

const Suggestions = ({
  strapiUrl,
  onSelectQuestion,
  variant,
  theming,
}: SuggestionsProps) => {
  const [questions, setQuestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    fetch(`${strapiUrl}/api/faq-ai-bot/suggestion-and-logo`, {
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

  const LoadingSkeleton = () => {
    if (variant === "floating") {
      return (
        <div className="sug-skeleton-float">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="sug-skeleton-item"
              style={{
                backgroundColor: theming?.primaryColor
                  ? `${theming.primaryColor}`
                  : "hsla(178, 100%, 51%, 0.05)",
                transform: i % 2 === 0 ? "rotate(1deg)" : "rotate(-1deg)",
              }}
            />
          ))}
          <div className="sug-skeleton-more" />
        </div>
      );
    }

    return (
      <div className="sug-skeleton-list">
        {[1, 2, 3].map((i) => (
          <div key={i} className="sug-skeleton-chip" />
        ))}
      </div>
    );
  };

  if (isLoading && questions.length === 0) {
    return <LoadingSkeleton />;
  }

  if (variant === "floating") {
    return (
      <div className="sug-float-wrap">
        {questions.map((q, index) => {
          return (
            <button
              key={`float-${index}-${q}`}
              onClick={() => onSelectQuestion(q)}
              className="sug-float-btn"
              style={{
                borderColor: "#bfdbfe",
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <span className="sug-float-text">{q}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="sug-list-wrap">
      {questions.map((q, index) => (
        <button
          key={`list-${index}-${q}`}
          onClick={() => onSelectQuestion(q)}
          className="sug-list-btn"
          style={{
            animationDelay: `${index * 0.05}s`,
          }}
        >
          {q}
        </button>
      ))}
    </div>
  );
};

export default Suggestions;
