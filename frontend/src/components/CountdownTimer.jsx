import { useState, useEffect } from 'react';

const CountdownTimer = ({ targetTime, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!targetTime || !targetTime.secondsUntilNext) {
      return;
    }

    const calculateTimeLeft = () => {
      const totalSeconds = targetTime.secondsUntilNext;
      
      if (totalSeconds <= 0) {
        if (onComplete) onComplete();
        return { hours: 0, minutes: 0, seconds: 0 };
      }

      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      return { hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime, onComplete]);

  if (!targetTime || !targetTime.nextBusTime) {
    return null;
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="flex items-center space-x-1">
        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {String(timeLeft.hours).padStart(2, '0')}
        </span>
        <span className="text-gray-500 dark:text-gray-400">:</span>
        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {String(timeLeft.minutes).padStart(2, '0')}
        </span>
        <span className="text-gray-500 dark:text-gray-400">:</span>
        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        until {targetTime.period} bus
      </span>
    </div>
  );
};

export default CountdownTimer;
