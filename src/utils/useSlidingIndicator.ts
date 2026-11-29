import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface IndicatorRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useSlidingIndicator<T extends HTMLElement = HTMLElement>(activeKey?: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, T>());
  const [rect, setRect] = useState<IndicatorRect | null>(null);
  const [animate, setAnimate] = useState(false);

  const register = useCallback(
    (key: string) => (el: T | null) => {
      if (el) {
        itemRefs.current.set(key, el);
      } else {
        itemRefs.current.delete(key);
      }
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

  useEffect(() => {
    if (!rect || animate || typeof requestAnimationFrame === "undefined") {
      return;
    }

    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [rect, animate]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container || typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    itemRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [measure]);

  return { containerRef, register, rect, animate };
}
