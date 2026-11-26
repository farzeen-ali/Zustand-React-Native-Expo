import { useRef } from 'react';

/** Increments on every render — used for the educational render-count badges. */
export function useRenderCount(): number {
  const count = useRef(0);
  // Intentionally increment during render to count parent re-renders for the demo.
  // eslint-disable-next-line react-hooks/refs -- deliberate render telemetry
  count.current += 1;
  // eslint-disable-next-line react-hooks/refs -- deliberate render telemetry
  return count.current;
}