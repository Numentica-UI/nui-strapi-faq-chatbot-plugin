"use client";

import DealCard from "./DealCard";

type Deal = {
  origin?: string;
  destination?: string;
  fare?: string | number;
  description?: string;
  imageUrl?: string;
};

type Props = {
  content: string;
  onClose: () => void;
};

export default function PopupCard({ content, onClose }: Props) {
  let deals: Deal[] = [];

  try {
    const parsed = JSON.parse(content);
    deals = Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    // fallback to text
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative z-10 w-[360px] rounded-2xl bg-white shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-20 bg-white/80 rounded-full px-2 py-1 text-sm hover:bg-white"
        >
          ✕
        </button>

        {deals.length > 0 ? (
          deals.map((d, i) => <DealCard key={i} deal={d} />)
        ) : (
          <div className="p-4 text-sm text-gray-700 whitespace-pre-wrap">
            {content}
          </div>
        )}
      </div>
    </div>
  );
}
