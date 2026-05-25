"use client";

import { useEffect, useState } from "react";

const EVENT_DATE = new Date("2026-08-08T16:00:00-04:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft {
  const diff = EVENT_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const units = [
  { key: "days", label: "Dias" },
  { key: "hours", label: "Horas" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Seg" },
] as const;

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calcTimeLeft());
    const id = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!timeLeft) {
    return (
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        {units.map((u) => (
          <div key={u.key} className="text-center">
            <div className="bg-purple-900/60 backdrop-blur-sm border border-purple-700/50 rounded-2xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
              <span className="text-2xl sm:text-3xl font-black text-gold-500">--</span>
            </div>
            <span className="text-purple-400 text-xs mt-2 block">{u.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-6">
      {units.map((u) => (
        <div key={u.key} className="text-center">
          <div className="bg-purple-900/60 backdrop-blur-sm border border-purple-700/50 rounded-2xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
            <span className="text-2xl sm:text-3xl font-black text-gold-500">
              {String(timeLeft[u.key]).padStart(2, "0")}
            </span>
          </div>
          <span className="text-purple-400 text-xs mt-2 block">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
