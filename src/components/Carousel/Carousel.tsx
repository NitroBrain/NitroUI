import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";

const SLIDE_MS = 600;

const navButton = (side: string) =>
  [
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl",
    "border border-overlay/[0.1] bg-elevated/70 text-fg-soft backdrop-blur-md",
    "shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.08*var(--nb-hl))),0_4px_16px_-4px_rgb(0_0_0/calc(0.6*var(--nb-sk)))]",
    "opacity-0 transition-[opacity,background-color,color,transform] duration-200",
    "group-hover/carousel:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 hover:bg-elevated-2/90 hover:text-fg active:scale-95 ui-focus",
    side,
  ].join(" ");

interface CarouselProps {
  items: React.ReactNode[];
  autoSlide?: boolean;
  autoSlideInterval?: number;
  className?: string;
}

const Carousel: React.FC<CarouselProps> = ({
  items,
  autoSlide = false,
  autoSlideInterval = 3000,
  className = "",
}) => {
  const count = items?.length ?? 0;
  const loops = count > 1;

  const [position, setPosition] = useState(0);
  const [animated, setAnimated] = useState(true);
  const currentIndex = count ? position % count : 0;

  useEffect(() => {
    if (!loops || position !== count) {
      return;
    }

    const t = setTimeout(() => {
      setAnimated(false);
      setPosition(0);
    }, SLIDE_MS);
    return () => clearTimeout(t);
  }, [position, count, loops]);

  const goToNext = useCallback(() => {
    setAnimated(true);
    setPosition((p) => (p >= count ? p : p + 1));
  }, [count]);

  const goToPrevious = () => {
    if (position > 0) {
      setAnimated(true);
      setPosition(position - 1);
      return;
    }

    setAnimated(false);
    setPosition(count);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimated(true);
        setPosition(count - 1);
      }),
    );
  };

  const goToIndex = (index: number) => {
    setAnimated(true);
    setPosition(index);
  };

  useEffect(() => {
    if (!autoSlide || !loops) {
      return;
    }

    const interval = setInterval(goToNext, autoSlideInterval);
    return () => clearInterval(interval);
  }, [autoSlide, autoSlideInterval, loops, goToNext]);

  const resolveNodeKey = (item: React.ReactNode, prefix: string) => {
    if (React.isValidElement(item) && item.key != null) {
      return `${prefix}-${String(item.key)}`;
    }

    if (typeof item === "string" || typeof item === "number") {
      return `${prefix}-${item}`;
    }

    if (typeof item === "boolean") {
      return `${prefix}-${item ? "true" : "false"}`;
    }

    if (item == null) {
      return `${prefix}-empty`;
    }

    if (Array.isArray(item)) {
      return `${prefix}-array-${item.length}`;
    }

    return `${prefix}-node`;
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div
      className={`group/carousel relative w-full min-w-0 max-w-3xl mx-auto ui-surface overflow-hidden [contain:inline-size] ${className}`}
    >
      <div
        className="flex"
        style={{
          transform: `translateX(-${position * 100}%)`,
          transition: animated ? `transform ${SLIDE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)` : "none",
        }}
      >
        {items.map((item) => (
          <div key={resolveNodeKey(item, "slide")} className="w-full flex-shrink-0">
            {item}
          </div>
        ))}
        {loops && (
          <div key="loop-clone" className="w-full flex-shrink-0" aria-hidden="true" inert>
            {items[0]}
          </div>
        )}
      </div>
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous slide"
            className={navButton("left-3")}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className={navButton("right-3")}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-overlay/[0.08] bg-black/40 px-2 py-1.5 backdrop-blur-md">
            {items.map((item, index) => (
              <button
                type="button"
                key={resolveNodeKey(item, "dot")}
                onClick={() => goToIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "w-5 bg-primary"
                    : "w-1.5 bg-overlay/25 hover:bg-overlay/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Carousel;
