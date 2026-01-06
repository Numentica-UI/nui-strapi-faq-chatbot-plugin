"use client";

const QUESTIONS = [
  "How do I get a refund?",
  "Can I Ship my Bike?",
  "Can I Travel with my pet?",
  "What Is Coummuter policy?",
  "Any Deals from Chennai to Coimbatore?",
];

type Props = {
  onSelect: (question: string) => void;
};

export default function SuggestedQuestions({ onSelect }: Props) {
  return (
    <div className="p-4 space-y-4 bg-white">
      {QUESTIONS.map((q) => (
        <button
          key={q}
          onClick={() => onSelect(q)}
          className="w-full flex items-center justify-between
                     rounded-lg  px-4 py-3 text-md
                     hover:bg-gray-50 bg-white shadow-md border border-gray-200 text-black"
        >
          {q}
          <span className="text-black">›</span>
        </button>
      ))}
    </div>
  );
}
