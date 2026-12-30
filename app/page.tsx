import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";
import Reveal from "@/components/reveal";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      {/* Hero Video Section with safe clearance below fixed header */}
      <section className="relative w-full min-h-[540px] lg:min-h-[600px] pt-24 pb-20 sm:pb-24 text-white overflow-hidden bg-[#041a4a]">
        <video
          className="absolute inset-0 w-full h-full object-cover transform-gpu pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#041a4a]/60 via-[#041a4a]/45 to-[#041a4a]/75" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#c3dfff] mb-5">
                Secure Assessment Platform
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-balance mb-5">
                Assessments in Secure Centers
              </h1>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                SkillKwiz – Verified Skills, Simplified Hiring. Authenticated
                assessments conducted in secure testing centers for data-driven
                recruitment.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] hover:bg-[#e13250] active:scale-[0.98] text-white px-8 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-[background-color,transform,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                >
                  Get Started
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center border border-white/60 hover:bg-white/10 hover:border-white active:scale-[0.98] text-white px-7 py-3 rounded-full font-semibold transition-[background-color,border-color,transform] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="flex justify-center items-center">
              <Image
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment network"
                width={460}
                height={360}
                priority
                className="w-full max-w-[300px] sm:max-w-[370px] lg:max-w-md h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call Center Visual cleanly flowing below the hero */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 -mt-14 sm:-mt-20 md:-mt-24">
        <div className="flex justify-center">
          <Image
            src="/images/homepage/call-center.png"
            alt="Assessment center professionals with headsets"
            width={1280}
            height={636}
            loading="lazy"
            className="w-full h-auto max-h-[270px] sm:max-h-[300px] object-contain drop-shadow-[0_14px_24px_rgba(4,26,74,0.16)]"
          />
        </div>
      </div>

      {/* SkillKwiz Tag + 4-Slide Banner Carousel */}
      <section className="relative z-10 pt-2 pb-12 md:pb-16 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="bg-[#f6c648] text-[#00418d] py-2.5 px-6 sm:px-7 inline-block rounded-lg md:transform md:-skew-x-6 sk-card-shadow">
            <h2 className="text-base sm:text-lg md:text-xl font-bold md:transform md:skew-x-6">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Use arrows, dots, or swipe to explore
          </p>
        </div>

        <Reveal>
          <LetterCarousel />
        </Reveal>
      </section>

      {/* Rest of the content */}
      <div className="bg-white relative z-10">
        <Reveal>
          <AuthenticateSkillsSection />
        </Reveal>
        <Reveal>
          <WhyChooseSection />
        </Reveal>
        <Reveal>
          <TestimonialsSection />
        </Reveal>
        <Reveal>
          <LoginSection />
        </Reveal>
      </div>
    </div>
  );
}
