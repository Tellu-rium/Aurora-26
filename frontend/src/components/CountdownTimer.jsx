import React, { useState, useEffect } from "react";

const CountdownTimer = () => {
  // Set target date
  const targetDate = new Date("2026-01-19T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  });

  const TimeBox = ({ value, label }) => (
    <div
      className="flex flex-col items-center justify-center hover:shadow-[0_0_50px_rgba(98,93,81,0.8)] hover:border-2 hover:border-[rgba(119,116,108,0.8)] 
    hover:bg-linear-to-b hover:from-gray-400 hover:via-black hover:to-gray-600bg-transparent backdrop-blur-md border border-white/20 rounded-xl p-4 w-24 h-24 
    md:w-32 md:h-32 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
    >
      <span className="font-['Inter'] font-bold text-3xl md:text-5xl ">
        {String(value).padStart(2, "0")}
      </span>
      <span className="font-['Inter'] font-medium text-sm md:text-base  mt-2">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center py-20 relative z-10">
      <h2 className="font-['Instrument_Serif'] text-5xl md:text-7xl text-white mb-12 text-center">
        Countdown
      </h2>
      <div className="flex content-center align-middle  gap-1 md:gap-8">
        <TimeBox value={timeLeft.days} label="Days" />
        <span className="text-white text-6xl ">:</span>
        <TimeBox value={timeLeft.hours} label="Hours" />
        <span className="text-white text-6xl ">:</span>
        <TimeBox value={timeLeft.minutes} label="Minutes" />
        <span className="text-white text-6xl ">:</span>
        <TimeBox value={timeLeft.seconds} label="Seconds" />
      </div>
    </div>
  );
};

export default CountdownTimer;
