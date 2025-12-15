import React from "react";

const CtfCard = ({ topic, difficulty, title,solves,success }) => {
  return (
    <div className="w-full sm:w-1/2 xl:w-1/3 p-3">
      <div className="h-full rounded-lg border border-slate-700 bg-slate-700/40 backdrop-blur-sm hover:border-slate-500 transition">

        <div className="flex items-center justify-between p-3">
          <h4 className="text-sm font-light text-slate-300">
            {topic}
          </h4>
          <span className="rounded-full border border-green-500 bg-green-600/20 px-3 py-1 text-xs font-medium text-green-400">
            {difficulty}
          </span>
        </div>

        <div className="px-3 py-2">
          <h3 className="text-base font-medium text-slate-100">
            {title}
          </h3>
        </div>

        <div className="flex items-center justify-between px-3 py-3 text-xs text-slate-400">
          <span>{solves} solves</span>
          <span>{success}% success</span>
        </div>

      </div>
    </div>
  );
};

export default CtfCard;
