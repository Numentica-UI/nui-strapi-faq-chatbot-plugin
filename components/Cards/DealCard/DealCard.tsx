import React from "react";
// Import your types if you have them
// import { Deal } from "../../../types/types";

// ADD 'export' HERE
export const DealCard = ({ record }: { record: any }) => (
  <div className="w-full max-w-[320px] overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100 animate-in fade-in slide-in-from-bottom-2 duration-500">
    <div className="bg-blue-900 h-24 flex items-center justify-center text-4xl">
      ✈️
    </div>
    <div className="p-5 space-y-3">
      <h3 className="text-xl font-bold text-[#003366] capitalize">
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
          <p className="text-4xl font-black text-[#003366] leading-none">
            ₹{record.fare}
          </p>
        </div>
        <button className="bg-[#003366] text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all">
          Book
        </button>
      </div>
    </div>
  </div>
);

// OR ADD THIS AT THE BOTTOM (Recommended for Registry use)
export default DealCard;
