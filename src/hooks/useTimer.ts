import { useState, useEffect } from 'react';

export const useTimer = (initialSeconds: number = 0): [number, () => void, () => void, () => void] => {
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const [active, setActive] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (active) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds + 1);
      }, 1000);
    } else if (!active && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [active, seconds]);

  const start = () => setActive(true);
  const stop = () => setActive(false);
  const reset = () => {
    setActive(false);
    setSeconds(0);
  };

  return [seconds, start, stop, reset];
};