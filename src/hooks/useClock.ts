import { useState, useEffect } from 'react';

/**
 * Custom hook to manage and provide a localized, real-time 24-hour clock string.
 */
export function useClock() {
  const [timeStr, setTimeStr] = useState('00:00:00');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return timeStr;
}
