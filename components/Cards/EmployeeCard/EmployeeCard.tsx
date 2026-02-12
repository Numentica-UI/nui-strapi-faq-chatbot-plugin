import React from "react";

export const EmployeeCard = ({
  record,
  style,
}: {
  record: any;
  style?: React.CSSProperties;
}) => {
  const formattedSalary = new Intl.NumberFormat("en-IN").format(record.salary);

  return (
    <div
      style={style}
      className="w-full max-w-[320px] rounded-2xl bg-white shadow-md border border-gray-100 p-5 animate-in fade-in slide-in-from-bottom-2 duration-500"
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          style={{
            borderColor: "var(--cb-primary)",
            color: "var(--cb-primary)",
          }}
          className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center text-xl border"
        >
          👤
        </div>
        <div className="overflow-hidden">
          <h3 className="font-bold text-gray-800 truncate">{record.name}</h3>
          <p
            style={{ color: "var(--cb-secondary)" }}
            className="text-[10px] truncate font-semibold"
          >
            {record.mailId}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-gray-50 pt-4">
        <div>
          <span className="text-[9px] text-gray-400 uppercase font-bold block">
            Joined
          </span>
          <span className="text-xs font-bold text-gray-700">{record.doj}</span>
        </div>
        <div>
          <span className="text-[9px] text-gray-400 uppercase font-bold block">
            Annual Salary
          </span>
          <span className="text-xs font-bold text-green-600">
            ₹{formattedSalary}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
