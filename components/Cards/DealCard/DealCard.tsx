import React from "react";

export const DealCard = ({
  record,
  style,
}: {
  record: any;
  style?: React.CSSProperties;
}) => (
  <div
    style={style}
    className="w-full max-w-[320px] overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100 animate-in fade-in slide-in-from-bottom-2 duration-500"
  >
    <div
      style={{
        background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
      }}
      className="h-24 flex items-center justify-center text-4xl opacity-80"
    >
      ✈️
    </div>
    <div className="p-5 space-y-3">
      <h3 className="text-xl font-bold text-gray-800 capitalize">
        {record.origin} to {record.destination}
      </h3>
      <p className="text-[11px] text-gray-500 leading-relaxed">
        {record.description}
      </p>
      <div className="flex items-end justify-between pt-2">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold">
            One Way from
          </p>
          <p className="text-4xl font-black text-gray-800 leading-none">
            ₹{record.fare}
          </p>
        </div>
        <button
          style={{
            background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
          }}
          className="text-white px-8 py-3 rounded-xl font-bold hover:brightness-110 transition-all shadow-md"
        >
          Book
        </button>
      </div>
    </div>
  </div>
);

export default DealCard;
