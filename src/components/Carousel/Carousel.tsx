import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "../Button";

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
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    if (!autoSlide || items.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, autoSlideInterval);
    return () => clearInterval(interval);
  }, [autoSlide, autoSlideInterval, items.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? items.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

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
    <div className={`relative w-full max-w-3xl mx-auto ui-surface overflow-hidden ${className}`}>
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item) => (
          <div key={resolveNodeKey(item, "slide")} className="w-full flex-shrink-0">
            {item}
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <>
          <Button
            onClick={goToPrevious}
            className="absolute left-2 top-1/2"
            aria-label="Previous slide"
            variant="white"
          >
            <ChevronLeft />
          </Button>
          <Button
            onClick={goToNext}
            className="absolute right-2 top-1/2"
            aria-label="Next slide"
            variant="white"
          >
            <ChevronRight />
          </Button>
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {items.map((item, index) => (
              <button
                key={resolveNodeKey(item, "dot")}
                onClick={() => goToIndex(index)}
                className={`w-2 h-2 rounded-full ${currentIndex === index ? "bg-slate-900" : "bg-slate-300"
                  } ui-focus-ring ui-interactive ui-press`}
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
