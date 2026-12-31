"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/5.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/6.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/5.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/7.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    if (isPaused || typeof document === "undefined" || document.hidden) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);
  }, [isPaused, stopTimer]);

  useEffect(() => {
    startTimer();
    const handleVisibility = () => {
      if (document.hidden) stopTimer();
      else startTimer();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      stopTimer();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [startTimer, stopTimer]);

  const goToIndex = (index: number) => {
    const normalized =
      ((index % testimonials.length) + testimonials.length) %
      testimonials.length;
    setActiveIndex(normalized);
    startTimer();
  };

  const total = testimonials.length;
  const visible = [
    testimonials[(activeIndex - 1 + total) % total],
    testimonials[activeIndex],
    testimonials[(activeIndex + 1) % total],
  ];

  return (
    <section
      className="py-10 md:py-14 bg-white border-t border-slate-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-2.5">
            Client Voices
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] tracking-tight">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => goToIndex(activeIndex - 1)}
            className="hidden md:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2.5 shadow-md hover:bg-gray-50 active:scale-95 transition-[transform,background-color] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#00418d]" />
          </button>

          <button
            type="button"
            onClick={() => goToIndex(activeIndex + 1)}
            className="hidden md:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2.5 shadow-md hover:bg-gray-50 active:scale-95 transition-[transform,background-color] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#00418d]" />
          </button>

          {/* Fixed-layout cards — zero reflow jank on switch */}
          <div className="flex justify-center items-center gap-4 mb-6 px-1 sm:px-10 md:px-14 min-h-[320px]">
            {visible.map((testimonial, slot) => {
              const isCenter = slot === 1;
              return (
                <div
                  key={`${slot}-${testimonial.id}`}
                  onClick={
                    !isCenter
                      ? () =>
                          goToIndex(
                            slot === 0 ? activeIndex - 1 : activeIndex + 1
                          )
                      : undefined
                  }
                  className={`bg-[#00418d] rounded-xl text-white flex-col justify-center transform-gpu transition-[transform,opacity] duration-300 ease-out ${
                    isCenter
                      ? "flex w-full md:w-[56%] min-h-[310px] p-6 sm:p-7 z-20 shadow-lg scale-100 opacity-100"
                      : "hidden md:flex md:w-[22%] min-h-[250px] p-4 z-10 shadow-md scale-95 opacity-75 cursor-pointer hover:opacity-90"
                  }`}
                >
                  <div className="flex flex-col items-center mb-4">
                    <div
                      className={`rounded-full overflow-hidden mb-3 border-2 border-white shrink-0 ${
                        isCenter ? "w-20 h-20" : "w-12 h-12"
                      }`}
                    >
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={isCenter ? 80 : 48}
                        height={isCenter ? 80 : 48}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3
                      className={`font-bold text-center ${
                        isCenter ? "text-lg" : "text-sm"
                      }`}
                    >
                      {testimonial.name}
                    </h3>
                    <p
                      className={`${
                        isCenter ? "text-sm" : "text-xs"
                      } text-blue-100 text-center`}
                    >
                      {testimonial.title}
                    </p>
                    <div className="flex mt-2 gap-0.5">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          className={`fill-[#f6c648] text-[#f6c648] ${
                            isCenter ? "w-4 h-4" : "w-3 h-3"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p
                    className={`leading-relaxed ${
                      isCenter
                        ? "text-sm sm:text-[15px] text-justify"
                        : "text-xs text-center line-clamp-4"
                    }`}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center items-center gap-2">
            {testimonials.map((t, index) => (
              <button
                key={t.id}
                type="button"
                onClick={() => goToIndex(index)}
                className={`h-3 rounded-full transition-[width,background-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] ${
                  index === activeIndex
                    ? "bg-[#00418d] w-7"
                    : "bg-gray-300 hover:bg-gray-400 w-3"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
