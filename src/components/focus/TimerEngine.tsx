import { useEffect } from 'react';

import { useFocusStore } from '@/store/useFocusStore';

/**
 * Subscribes only to `isTimerRunning`. Drives the 1s tick without
 * re-rendering timer UI — state updates flow to TimerPanel via selectors.
 */
export function TimerEngine() {
  const isTimerRunning = useFocusStore((state) => state.isTimerRunning);

  useEffect(() => {
    if (!isTimerRunning) {
      return;
    }
    const id = setInterval(() => {
      useFocusStore.getState().tickTimer();
    }, 1000);
    return () => clearInterval(id);
  }, [isTimerRunning]);

  return null;
}