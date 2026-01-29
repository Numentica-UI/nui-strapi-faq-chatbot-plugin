import React from "react";

export const TourCard = ({ record }: { record: any }) => (
  <div className="w-full max-w-[320px] overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100 animate-in fade-in slide-in-from-bottom-2 duration-500">
    {/* Image section matching your reference */}
    <div className="relative h-44 bg-gray-100">
      <img
        src={
          record?.Image?.url
            ? `http://localhost:1337${record.Image.url}`
            : "/placeholder.jpg"
        }
        alt={record.tourName}
        className="w-full h-full object-cover"
      />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm border border-white/50">
        ⏱️ {record.duration}
      </div>
    </div>

    <div className="p-5">
      <h3 className="text-xl font-bold text-[#003366] leading-tight mb-2">
        {record.tourName}
      </h3>
      <p className="text-[11px] text-gray-500 leading-relaxed mb-4 line-clamp-2">
        {record.description}
      </p>

      <div className="flex items-end justify-between border-t border-gray-50 pt-4">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold">
            Fares from
          </p>
          <p className="text-4xl font-black text-[#003366]">${record.fare}</p>
        </div>
        <button className="bg-[#003366] text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-[#002244] transition-all active:scale-95 shadow-lg shadow-blue-100">
          Book
        </button>
      </div>
    </div>
  </div>
);

export default TourCard;
