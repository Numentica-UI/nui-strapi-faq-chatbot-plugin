import React from "react";

// Remove markdown syntax to compare plain text versions
const getPlainText = (text: string): string => {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
};

// Deduplicate lines that are plain text versions of markdown lines
const deduplicateContent = (text: string): string => {
  const lines = text.split("\n");
  const seenPlainTexts = new Set<string>();
  const result: string[] = [];

  for (const line of lines) {
    const plainVersion = getPlainText(line);

    if (seenPlainTexts.has(plainVersion.trim())) {
      continue;
    }

    seenPlainTexts.add(plainVersion.trim());
    result.push(line);
  }

  return result.join("\n");
};

// Smart line break helper - add newlines before numbered/bulleted items
const smartFormatText = (text: string): string => {
  let formatted = text.replace(/([.!?])\s*(\d+\.)/g, "$1\n$2");
  formatted = formatted.replace(/([.!?])\s*(-\s)/g, "$1\n$2");
  return formatted;
};

export const parseMarkdown = (text: string): React.ReactNode[] => {
  if (!text) return [];

  // Replace /n with actual newlines
  let cleanText = text.replace(/\/n/g, "\n");

  // First, deduplicate the content
  cleanText = deduplicateContent(cleanText);

  // Then, smart format the text to add line breaks
  cleanText = smartFormatText(cleanText);

  const lines = cleanText.split("\n");
  const result: React.ReactNode[] = [];

  lines.forEach((line: string, lineIdx: number) => {
    if (!line.trim()) {
      if (result.length > 0) {
        result.push(React.createElement("br", { key: `br-${lineIdx}` }));
      }
      return;
    }

    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    const boldRegex = /\*\*(.+?)\*\*/g;
    const italicRegex = /(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g;
    const codeRegex = /`([^`]+)`/g;

    const matches: Array<{
      type: string;
      start: number;
      end: number;
      content: string;
    }> = [];

    let match: RegExpExecArray | null;
    boldRegex.lastIndex = 0;
    while ((match = boldRegex.exec(line)) !== null) {
      matches.push({
        type: "bold",
        start: match.index,
        end: match.index + match[0].length,
        content: match[1],
      });
    }

    italicRegex.lastIndex = 0;
    while ((match = italicRegex.exec(line)) !== null) {
      if (!matches.some((m) => m.start <= match!.index && m.end > match!.index)) {
        matches.push({
          type: "italic",
          start: match.index,
          end: match.index + match[0].length,
          content: match[1],
        });
      }
    }

    codeRegex.lastIndex = 0;
    while ((match = codeRegex.exec(line)) !== null) {
      matches.push({
        type: "code",
        start: match.index,
        end: match.index + match[0].length,
        content: match[1],
      });
    }

    matches.sort((a, b) => a.start - b.start);

    matches.forEach((m, idx) => {
      if (m.start > lastIndex) {
        parts.push(line.substring(lastIndex, m.start));
      }

      if (m.type === "bold") {
        parts.push(
          React.createElement("strong", { key: `bold-${lineIdx}-${idx}` }, m.content)
        );
      } else if (m.type === "italic") {
        parts.push(React.createElement("em", { key: `italic-${lineIdx}-${idx}` }, m.content));
      } else if (m.type === "code") {
        parts.push(
          React.createElement(
            "code",
            {
              key: `code-${lineIdx}-${idx}`,
              style: {
                backgroundColor: "rgba(0, 0, 0, 0.1)",
                padding: "2px 6px",
                borderRadius: "3px",
                fontFamily: "monospace",
                fontSize: "0.9em",
              },
            },
            m.content
          )
        );
      }

      lastIndex = m.end;
    });

    if (lastIndex < line.length) {
      parts.push(line.substring(lastIndex));
    }

    if (parts.length > 0) {
      result.push(
        React.createElement(
          "div",
          { key: `line-${lineIdx}` },
          parts.length === 0 ? line : parts
        )
      );
    }
  });

  return result.length === 0 ? [text] : result;
};
