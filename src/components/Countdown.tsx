"use client";

import { useEffect, useState } from "react";

type CountdownProps = {
  targetDate: string;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export default function Countdown({
  targetDate,
}: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    function calculateTime() {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();

      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });

        return;
      }

      const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
      );

      const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      );

      const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
      );

      const seconds = Math.floor(
        (difference / 1000) % 60
      );

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
      });
    }

    calculateTime();

    const timer = setInterval(calculateTime, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown">
      <div className="countdownItem">
        <strong>{timeLeft.days}</strong>
        <span>Days</span>
      </div>

      <div className="countdownItem">
        <strong>{timeLeft.hours}</strong>
        <span>Hours</span>
      </div>

      <div className="countdownItem">
        <strong>{timeLeft.minutes}</strong>
        <span>Minutes</span>
      </div>

      <div className="countdownItem">
        <strong>{timeLeft.seconds}</strong>
        <span>Seconds</span>
      </div>
    </div>
  );
}