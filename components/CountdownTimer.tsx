import React, { useState, useEffect } from 'react';

const CountdownTimer: React.FC = () => {
  const calculateTimeLeft = () => {
    const targetDate = new Date("2026-02-12T00:00:00");
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();
    
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toBengali = (num: number) => {
    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().split('').map(c => bengaliDigits[parseInt(c)] || c).join('');
  };

  if (!mounted) return null;

  const timeUnits = [
    { label: 'দিন', value: timeLeft.days },
    { label: 'ঘণ্টা', value: timeLeft.hours },
    { label: 'মি.', value: timeLeft.minutes },
    { label: 'সে.', value: timeLeft.seconds },
  ];

  return (
    <div className="mb-10 animate-fade-in-up">
      <div className="inline-block relative">
        <p className="text-emerald-800 font-bold mb-5 text-xl tracking-wide">গণভোট পর্যন্ত সময়</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3 md:gap-6">
        {timeUnits.map((unit, index) => (
          <div key={index} className="flex flex-col items-center justify-center bg-white border border-emerald-100/50 rounded-2xl p-4 w-20 h-24 md:w-28 md:h-32 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-emerald-100/50 hover:-translate-y-1 transition-all duration-300">
            <span className="text-2xl md:text-4xl font-bold text-emerald-600 mb-1">
              {toBengali(unit.value)}
            </span>
            <span className="text-xs md:text-sm text-slate-500 font-medium">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;