import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface IndicatorRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

// useLayoutEffect warns during SSR; fall back to useEffect there.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Tracks the position of the active item inside a `position: relative` container so a
 * single indicator element can slide between items.
 *
 * - `containerRef` goes on the relative wrapper.
 * - `register(key)` returns a ref callback for each item.
 * - `rect` is the active item's box relative to the container (null when none is active).
 * - `animate` turns true one frame after the first measurement, so the indicator appears
 *   in place on mount and only slides on later changes.
 */
export function useSlidingIndicator<T extends HTMLElement = HTMLElement>(activeKey?: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, T>());
  const [rect, setRect] = useState<IndicatorRect | null>(null);
  const [animate, setAnimate] = useState(false);

  const register = useCallback(
    (key: string) => (el: T | null) => {
      if (el) itemRefs.current.set(key, el);
      else itemRefs.current.delete(key);
    },
    [],
  );

  const measure = useCallback(() => {
    const el = activeKey ? itemRefs.current.get(activeKey) : undefined;
    if (!el || el.offsetWidth === 0) {
      setRect(null);
      return;
    }
    const next = {
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    };
    setRect((prev) =>
      prev &&
      prev.left === next.left &&
      prev.top === next.top &&
      prev.width === next.width &&
      prev.height === next.height
        ? prev
        : next,
    );
  }, [activeKey]);

  useIsoLayoutEffect(() => {
    measure();
  }, [measure]);

  // Enable the transition only after the first placement.
  useEffect(() => {
    if (!rect || animate || typeof requestAnimationFrame === "undefined") return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [rect, animate]);

  // Re-measure when the container or any item resizes (fonts loading, breakpoints, labels).
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    itemRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [measure]);

  return { containerRef, register, rect, animate };
}
