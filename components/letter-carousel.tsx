"use client";

import type React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
  objectPosition: string;
  imageClassName?: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    objectPosition: "object-center",
    imageClassName: "bg-white object-contain md:object-cover",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    objectPosition: "object-top",
    imageClassName: "bg-white object-contain",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    objectPosition: "object-center",
    imageClassName: "bg-[#0a1d3d] object-cover",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description:
      "The World's Largest Skill Assessment Library — connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    objectPosition: "object-center",
    imageClassName: "bg-white object-contain",
  },
];

const AUTO_ADVANCE_MS = 5500;

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);

  const stopAutoAdvance = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startAutoAdvance = useCallback(() => {
    stopAutoAdvance();
    if (isPaused || typeof document === "undefined" || document.hidden) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
  }, [isPaused, stopAutoAdvance]);

  useEffect(() => {
    startAutoAdvance();
    const handleVisibility = () => {
      if (document.hidden) {
        stopAutoAdvance();
      } else {
        startAutoAdvance();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      stopAutoAdvance();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [startAutoAdvance, stopAutoAdvance]);

  // Never drop clicks — always respond immediately and reset the timer
  const goToSlide = (index: number) => {
    const normalized = ((index % slides.length) + slides.length) % slides.length;
    setCurrentSlide(normalized);
    startAutoAdvance();
  };

  const nextSlide = () => goToSlide(currentSlide + 1);
  const prevSlide = () => goToSlide(currentSlide - 1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div
        className="relative overflow-hidden rounded-2xl bg-[#0a1d3d] sk-card-shadow ring-1 ring-slate-900/5 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="SkillKwiz highlights"
      >
        {/* Minimal SaaS slide counter pill */}
        <div
          aria-hidden="true"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 rounded-full bg-[#041533]/65 border border-white/20 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white/95 tabular-nums"
        >
          {String(currentSlide + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}
        </div>
        {/* Single GPU-composited sliding track — zero layout reflow, zero stuck clicks */}
        <div className="relative h-[300px] sm:h-[360px] md:h-[420px] w-full overflow-hidden">
          <div
            className="flex h-full w-full transform-gpu will-change-transform transition-transform duration-500 ease-out"
            style={{
              transform: `translate3d(-${currentSlide * 100}%, 0, 0)`,
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                aria-hidden={index !== currentSlide}
                className="relative w-full h-full shrink-0"
              >
                {/* Background Image (preloaded after resize — ~80-200 KB each) */}
                <Image
                  src={slide.backgroundImage}
                  alt={`${slide.title} banner`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className={`${slide.imageClassName ?? "object-cover"} ${
                    slide.objectPosition
                  }`}
                  priority={index === 0}
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041533]/40 via-transparent to-transparent" />

                {/* Centered Slide Content with clean frosted backing so bright images stay un-darkened */}
                <div className="relative z-10 flex flex-col justify-center items-center h-full px-12 sm:px-16 md:px-20 pb-8 text-center">
                  <div className="rounded-2xl bg-[#041533]/75 px-5 py-4 sm:px-8 sm:py-5 shadow-xl border border-white/15 max-w-2xl">
                    <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                      {slide.letters.map((letter, letterIndex) => (
                        <div
                          key={`${slide.title}-${letterIndex}`}
                          className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-lg sm:text-xl md:text-3xl font-bold rounded-lg shadow-lg border border-white/15 transition-transform duration-200 hover:scale-105"
                        >
                          {letter}
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg sm:text-2xl md:text-3xl font-bold text-white mb-1.5 drop-shadow">
                      {slide.title}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-white/95 max-w-xl mx-auto">
                      {slide.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation buttons safely inside viewport */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white active:scale-95 p-2 sm:p-2.5 rounded-full shadow-md z-20 transition-[transform,background-color] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white active:scale-95 p-2 sm:p-2.5 rounded-full shadow-md z-20 transition-[transform,background-color] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-[width,background-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-white/75 hover:bg-white w-2.5"
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentSlide ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
