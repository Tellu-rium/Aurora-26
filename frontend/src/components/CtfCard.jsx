import React from "react";

const CtfCard = ({ topic, difficulty, title, solves, success }) => {
  return (
    <div className="w-full md:w-1/2 p-4">
      <div className="h-full relative overflow-hidden rounded-2xl border border-blue-500/30 bg-[#0a0f1e]/80 backdrop-blur-md shadow-[0_0_15px_rgba(8,112,184,0.2)] hover:shadow-[0_0_25px_rgba(8,112,184,0.4)] hover:border-blue-400/50 transition-all duration-300 group">

        {/* Top Glow Gradient */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>

        <div className="p-6 flex flex-col h-full">
          <div className="flex items-start justify-between mb-4">
            <div className="flex flex-col items-start text-left">
              <span className="text-gray-400 text-sm font-medium tracking-wide mb-1">{topic}</span>
              <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                {title}
              </h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
              difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
              {difficulty}
            </span>
          </div>

          <div className="mt-auto pt-4 border-t border-blue-500/10 flex items-center justify-between text-sm text-gray-500 font-mono">
            <div className="flex items-center gap-2">
              <span>{solves} solves</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{success}% success</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CtfCard;

