import React from "react";

export const TourCard = ({
  record,
  style,
  strapiUrl = "http://localhost:1337",
}: any) => (
  <div
    style={style}
    className="group w-full max-w-[340px] overflow-hidden rounded-[2rem] bg-white shadow-xl border border-gray-50 transition-all duration-300 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-4"
  >
    <div className="relative h-48 overflow-hidden">
      <img
        src={
          record?.Image?.url
            ? `${strapiUrl}${record.Image.url}`
            : "/api/placeholder/400/320"
        }
        alt={record.tourName}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black text-white uppercase border border-white/30 shadow-xl">
        ⏱️ {record.duration}
      </div>
    </div>

    <div className="p-6">
      <h3 className="text-2xl font-black text-gray-800 leading-tight mb-2 tracking-tight">
        {record.tourName}
      </h3>
      <p className="text-[12px] text-gray-500 font-medium leading-relaxed mb-6 line-clamp-2">
        {record.description}
      </p>

      <div className="flex items-center justify-between pt-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest">
            Fares from
          </span>
          <div className="flex items-baseline gap-0.5">
            <span className="text-lg font-bold text-gray-800">$</span>
            <span className="text-4xl font-black text-gray-800 tracking-tighter">
              {record.fare}
            </span>
          </div>
        </div>

        <button
          style={{
            background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
          }}
          className="text-white px-7 py-3 rounded-2xl font-bold text-sm shadow-lg transition-all hover:brightness-110 active:scale-95"
        >
          Book Now
        </button>
      </div>
    </div>
  </div>
);

export default TourCard;
