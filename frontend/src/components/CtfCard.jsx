import React from "react";

const CtfCard = ({ title, value }) => {
  return (
    <div className="rounded-lg p-3 bg-slate-700/40 border border-slate-700 text-center">
      <div className="text-xs text-slate-300">{title}</div>
      <div className="font-bold text-lg">{value}</div>
    </div>
  );
};

export default CtfCard;
