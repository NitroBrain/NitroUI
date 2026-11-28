import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";

/** Slide duration in ms — keep in sync with the track's transition. */
const SLIDE_MS = 600;

const navButton = (side: string) =>
  [
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl",
    "border border-white/[0.1] bg-elevated/70 text-fg-soft backdrop-blur-md",
    "shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_4px_16px_-4px_rgb(0_0_0/0.6)]",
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

  /*
   * Infinite loop: the track renders [...items, clone of first]. `position` indexes into
   * that track. Moving forward past the last real slide lands on the clone, and once the
   * slide finishes we snap (without animation) to the real first slide — which looks
   * identical, so the carousel appears to keep going forward forever.
   */
  const [position, setPosition] = useState(0);
  const [animated, setAnimated] = useState(true);
  const currentIndex = count ? position % count : 0;

  // Landed on the clone → silently jump back to the real first slide.
  useEffect(() => {
    if (!loops || position !== count) return;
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
    // At the first slide: snap to the clone (same picture), then animate back one step.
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
    if (!autoSlide || !loops) return;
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

  if (!items || items.length === 0) return null;

  return (
    <div className={`group/carousel relative w-full max-w-3xl mx-auto ui-surface overflow-hidden ${className}`}>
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
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/[0.08] bg-black/40 px-2 py-1.5 backdrop-blur-md">
            {items.map((item, index) => (
              <button
                type="button"
                key={resolveNodeKey(item, "dot")}
                onClick={() => goToIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === index ? "w-5 bg-fg shadow-[0_0_8px_rgb(255_255_255/0.6)]" : "w-1.5 bg-white/25 hover:bg-white/50"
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
