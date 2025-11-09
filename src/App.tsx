import React, { useRef, useState, useEffect, useCallback } from "react";
import { presentationData } from "./data/presentationData";
import type { SlideData } from "./types";

const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={3}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m4.5 12.75 6 6 9-13.5"
    />
  </svg>
);

// New, more vibrant and distinct color palette
const hackSlideGradients = [
  "from-rose-600/70 to-gray-900", // 1. Red
  "from-orange-500/70 to-gray-900", // 2. Orange
  "from-amber-400/70 to-gray-900", // 3. Amber
  "from-lime-400/70 to-gray-900", // 4. Lime
  "from-emerald-500/70 to-gray-900", // 5. Emerald
  "from-teal-400/70 to-gray-900", // 6. Teal
  "from-cyan-400/70 to-gray-900", // 7. Cyan
  "from-sky-500/70 to-gray-900", // 8. Sky Blue
  "from-violet-600/70 to-gray-900", // 9. Violet
  "from-fuchsia-500/70 to-gray-900", // 10. Fuchsia
];

const hackSlideGlows = [
  "bg-rose-500/15",
  "bg-orange-500/15",
  "bg-amber-400/15",
  "bg-lime-400/15",
  "bg-emerald-500/15",
  "bg-teal-400/15",
  "bg-cyan-400/15",
  "bg-sky-500/15",
  "bg-violet-600/15",
  "bg-fuchsia-500/15",
];

const SlideCard: React.FC<{ slideData: SlideData; index: number }> = ({
  slideData,
}) => {
  const { slide, type, id } = slideData;
  const { imageComponent: ImageComponent } = slide;

  // Refined styles for a more premium feel, now with responsive adjustments
  const baseCardContainerStyle =
    "w-full max-w-6xl text-center p-px rounded-3xl transition-all duration-500 ease-in-out";
  const baseCardInnerStyle =
    "w-full h-full bg-gray-900/50 backdrop-blur-2xl p-6 sm:p-8 lg:p-12 rounded-[23px] shadow-2xl";

  if (type === "title") {
    return (
      <section
        className="h-screen w-full flex flex-col justify-center items-center p-4 sm:p-8 bg-gradient-to-br from-gray-900 via-purple-900/80 to-rose-900/60 relative overflow-hidden"
        aria-labelledby={`slide-title-${id}`}
        style={{ scrollSnapAlign: "start", scrollSnapStop: "always" }}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-rose-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
        <div
          className={`${baseCardContainerStyle} bg-gradient-to-br from-orange-400/50 to-transparent transform hover:scale-[1.02] hover:shadow-lg`}
        >
          <div className={baseCardInnerStyle}>
            <h2
              id={`slide-title-${id}`}
              className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-2 sm:mb-4 tracking-tight uppercase bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 text-transparent bg-clip-text"
            >
              {slide.title}
            </h2>
            <p className="text-sm sm:text-lg lg:text-xl font-light text-gray-300 mb-4 sm:mb-8 max-w-3xl mx-auto">
              {slide.subtitle}
            </p>
            <blockquote className="text-xs sm:text-sm lg:text-base italic text-gray-400 border-l-4 border-orange-400 pl-6">
              "{slide.quote}"
            </blockquote>
          </div>
        </div>
      </section>
    );
  }

  if (type === "closing") {
    return (
      <section
        className="h-screen w-full flex flex-col justify-center items-center p-4 sm:p-8 bg-gradient-to-br from-gray-900 via-teal-900/80 to-sky-900/60 relative overflow-hidden"
        aria-labelledby={`slide-title-${id}`}
        style={{ scrollSnapAlign: "start", scrollSnapStop: "always" }}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds.png')] opacity-5"></div>
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-sky-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-emerald-500/10 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
        <div
          className={`${baseCardContainerStyle} bg-gradient-to-br from-cyan-400/50 to-transparent transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-lg`}
        >
          <div className={baseCardInnerStyle}>
            <h2
              id={`slide-title-${id}`}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black mb-4 sm:mb-6 tracking-wide uppercase bg-gradient-to-r from-teal-300 via-sky-300 to-blue-300 text-transparent bg-clip-text"
            >
              {slide.title}
            </h2>
            <p className="text-sm sm:text-lg lg:text-xl font-light text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
              {slide.subtitle}
            </p>
            <blockquote className="text-xs sm:text-sm lg:text-base italic text-gray-400 border-l-4 border-cyan-300 pl-6">
              "{slide.quote}"
            </blockquote>
          </div>
        </div>
      </section>
    );
  }

  const gradientClass =
    hackSlideGradients[id - 1] || "from-gray-800 to-gray-900";
  const glowClass = hackSlideGlows[id - 1] || "bg-white/5";

  return (
    <section
      className={`h-screen w-full flex flex-col justify-center items-center p-4 sm:p-8 bg-gradient-to-br ${gradientClass} relative overflow-hidden`}
      aria-labelledby={`slide-title-${id}`}
      style={{ scrollSnapAlign: "start", scrollSnapStop: "always" }}
    >
      <div
        className={`absolute -top-1/4 -right-1/4 w-3/4 h-3/4 ${glowClass} rounded-full filter blur-3xl animate-pulse`}
      ></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-3/4 h-3/4 bg-black/20 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>

      <div className="relative w-full max-w-6xl flex justify-center items-center">
        <div
          className={`${baseCardContainerStyle} bg-gradient-to-br from-white/25 to-white/5 relative z-10`}
        >
          <div
            className={`${baseCardInnerStyle} flex flex-col md:flex-row items-center gap-6 md:gap-12 text-left`}
          >
            {ImageComponent && (
              <div className="w-full md:w-2/5 flex-shrink-0 flex justify-center items-center p-4">
                <div className="w-3/4 max-w-[200px] md:max-w-xs text-white">
                  <ImageComponent />
                </div>
              </div>
            )}
            <div className="w-full md:w-3/5">
              <div>
                <h2
                  id={`slide-title-${id}`}
                  className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 tracking-tight text-white leading-tight uppercase"
                >
                  {slide.title}
                </h2>
                {slide.points && (
                  <ul className="space-y-2 sm:space-y-4 text-sm sm:text-lg text-gray-200 list-none p-0 mb-6 sm:mb-8">
                    {slide.points.map((point, i) => (
                      <li
                        key={i}
                        className="font-light opacity-90 hover:opacity-100 transition-opacity flex items-start gap-2 sm:gap-4"
                      >
                        <span className="text-white/80 mt-1 sm:mt-1.5 flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6">
                          <CheckIcon />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {slide.quote && (
                  <blockquote className="text-sm sm:text-lg italic text-gray-300 border-l-4 border-white/30 pl-6 font-regular">
                    "{slide.quote}"
                  </blockquote>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const isScrolling = useRef(false);
  const touchStartY = useRef(0);
  const presentationLength = presentationData.length;

  const SCROLL_DEBOUNCE_TIME = 800;

  const scrollToSlide = useCallback((slideIndex: number) => {
    const mainEl = mainRef.current;
    if (mainEl) {
      // Obtener la posición real de la diapositiva en el DOM
      const slides = mainEl.querySelectorAll('section');
      const targetSlide = slides[slideIndex];
      
      if (targetSlide) {
        targetSlide.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        setCurrentSlide(slideIndex);
      }
    }
  }, []);

  const handleScrollAttempt = useCallback(
    (direction: number) => {
      if (isScrolling.current) {
        return;
      }

      const nextSlide = currentSlide + direction;

      if (nextSlide >= 0 && nextSlide < presentationLength) {
        isScrolling.current = true;
        scrollToSlide(nextSlide);
        setTimeout(() => {
          isScrolling.current = false;
        }, SCROLL_DEBOUNCE_TIME);
      }
    },
    [currentSlide, presentationLength, scrollToSlide, SCROLL_DEBOUNCE_TIME]
  );

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const direction = e.deltaY > 0 ? 1 : -1;
      handleScrollAttempt(direction);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isScrolling.current) return;

      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY.current - touchEndY;

      // Threshold de 50px para detectar swipe intencional
      if (Math.abs(deltaY) > 50) {
        e.preventDefault();
        const direction = deltaY > 0 ? 1 : -1;
        handleScrollAttempt(direction);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        handleScrollAttempt(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        handleScrollAttempt(-1);
      }
    };

    // Listener para detectar cuando el scroll natural se detiene
    let scrollTimeout: NodeJS.Timeout;
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (mainEl && !isScrolling.current) {
          // Detectar la diapositiva actual basándose en la posición del scroll
          const slides = mainEl.querySelectorAll('section');
          const scrollPosition = mainEl.scrollTop;
          const viewportHeight = window.innerHeight;
          
          let closestSlideIndex = 0;
          let minDistance = Infinity;
          
          slides.forEach((slide, index) => {
            const slideTop = (slide as HTMLElement).offsetTop;
            const distance = Math.abs(scrollPosition - slideTop);
            
            if (distance < minDistance) {
              minDistance = distance;
              closestSlideIndex = index;
            }
          });
          
          // Si no estamos exactamente en una diapositiva, ajustar
          if (minDistance > 10) {
            setCurrentSlide(closestSlideIndex);
            scrollToSlide(closestSlideIndex);
          } else {
            setCurrentSlide(closestSlideIndex);
          }
        }
      }, 150);
    };

    window.addEventListener("keydown", handleKeyDown, { passive: false });
    mainEl.addEventListener("wheel", handleWheel, { passive: false });
    mainEl.addEventListener("touchstart", handleTouchStart, { passive: true });
    mainEl.addEventListener("touchend", handleTouchEnd, { passive: false });
    mainEl.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(scrollTimeout);
      window.removeEventListener("keydown", handleKeyDown);
      mainEl.removeEventListener("wheel", handleWheel);
      mainEl.removeEventListener("touchstart", handleTouchStart);
      mainEl.removeEventListener("touchend", handleTouchEnd);
      mainEl.removeEventListener("scroll", handleScroll);
    };
  }, [handleScrollAttempt, scrollToSlide]);

  return (
    <div className="bg-gray-900 text-white h-screen overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 text-center p-4 bg-gray-950/80 backdrop-blur-md">
        <h1 className="text-base sm:text-2xl font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400">
          TOP 10 HACKS PARA PRESENTAR COMO UN PRO
        </h1>
        <p className="text-gray-400 mt-1 text-xs sm:text-sm font-light tracking-wide">
          Una guía visual para romperla en tus exposiciones
        </p>
      </header>

      <main
        ref={mainRef}
        className="h-screen overflow-y-auto scroll-smooth"
        style={{
          scrollSnapType: "y mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {presentationData.map((slide, index) => (
          <SlideCard key={slide.id} slideData={slide} index={index} />
        ))}
      </main>
    </div>
  );
}
