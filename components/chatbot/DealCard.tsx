"use client";

import { Deal } from "./chatbot";

type Props = {
  deal: Deal;
};

export default function DealCard({ deal }: Props) {
  return (
    <div className="w-80 overflow-hidden rounded-2xl bg-white shadow-lg">
      {/* Image */}
      {deal.image && (
        <img
          src={deal.image}
          alt={`${deal.origin} to ${deal.destination}`}
          className="h-48 w-full object-cover"
        />
      )}

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-bold text-blue-900">
          {deal.origin} to {deal.destination}
        </h3>

        {deal.description && (
          <p className="text-sm text-gray-600">{deal.description}</p>
        )}

        <p className="text-xs text-gray-500">
          Price all-in incl. taxes and fees. Terms and Conditions apply.
        </p>

        {/* Price + Button */}
        <div className="flex items-end justify-between pt-2">
          <div>
            <p className="text-xs text-gray-500">One Way fares from</p>
            <p className="text-4xl font-extrabold text-blue-900">{deal.fare}</p>
          </div>

          <button className="rounded-xl bg-blue-900 px-5 py-2 text-white text-sm font-semibold hover:bg-blue-800">
            Book
          </button>
        </div>
      </div>
    </div>
  );
}
