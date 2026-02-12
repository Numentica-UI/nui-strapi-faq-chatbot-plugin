import React from "react";

const GenericCard = ({
  record,
  style,
}: {
  record: any;
  style?: React.CSSProperties;
}) => {
  const displayFields = Object.entries(record).filter(
    ([key]) =>
      ![
        "id",
        "__collectionUid",
        "documentId",
        "publishedAt",
        "createdAt",
        "updatedAt",
      ].includes(key),
  );

  return (
    <div
      style={style}
      className="w-full max-w-[320px] bg-white border border-gray-200 rounded-2xl shadow-lg p-4"
    >
      <div
        style={{ color: "var(--cb-primary)" }}
        className="text-[10px] font-bold uppercase mb-2"
      >
        {record.__collectionUid?.split(".").pop()} Information
      </div>
      <div className="space-y-2">
        {displayFields.map(([key, value]) => (
          <div key={key} className="flex flex-col border-b border-gray-50 pb-1">
            <span className="text-[10px] text-gray-400 uppercase">
              {key.replace(/_/g, " ")}
            </span>
            <span className="text-sm font-medium text-gray-800">
              {String(value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenericCard;
