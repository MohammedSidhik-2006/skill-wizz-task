import Image from "next/image";
import Link from "next/link";
import AboutVideoPlayer from "@/components/about-video-player";
import Reveal from "@/components/reveal";

const pillars = [
  {
    title: "OUR VISION",
    icon: "/images/aboutpage/eye.gif",
    alt: "Our Vision animated icon",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    icon: "/images/aboutpage/mission.gif",
    alt: "Our Mission animated icon",
    text: "To deliver secure, standardized, and unbiased skill evaluations that verify real-world capability and save valuable hiring time for organizations.",
  },
  {
    title: "OUR PURPOSE",
    icon: "/images/aboutpage/purpose.gif",
    alt: "Our Purpose animated icon",
    text: "To create lasting value for candidates and employers by connecting verified talent directly with the opportunities where they will thrive.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white overflow-x-clip">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-24 pb-12 md:pb-14">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0 transform-gpu pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#041a4a]/65 via-[#041a4a]/55 to-[#041a4a]/75 z-0" />

        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none z-0 hidden md:flex items-center justify-end">
          <Image
            src="/images/homepage/home_globe.gif"
            alt=""
            width={520}
            height={360}
            aria-hidden="true"
            className="w-full max-w-md h-auto object-contain"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12 relative z-10 text-center">
          <p className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#c3dfff] mb-5">
            About SkillKwiz
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance mb-5">
            Elevate Your Business
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-white/90 leading-relaxed mb-7 text-justify sm:text-center">
            Skill assessments done with the utmost knowledge, integrity, trust,
            respect, and security. Our objective is to provide you with accurate
            insights into the skill levels of your current and prospective
            workforce.
          </p>
          <Link
            href="/services?mode=signup"
            className="inline-flex items-center justify-center bg-[#f73e5d] hover:bg-[#e13250] active:scale-[0.98] text-white px-8 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-[background-color,transform,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
          >
            Sign Up
          </Link>
        </div>
      </section>

      {/* Vision / Mission / Purpose Section */}
      <Reveal>
        <section className="w-full bg-white py-10 md:py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="group bg-white hover:bg-[#00418d] transition-[background-color,transform,box-shadow,border-color] duration-300 p-6 sm:p-7 rounded-2xl border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover hover:-translate-y-1 flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-[#f0f7ff] group-hover:bg-white/95 flex items-center justify-center mb-5 transition-colors duration-300 shrink-0">
                  <Image
                    src={pillar.icon}
                    alt={pillar.alt}
                    width={72}
                    height={72}
                    loading="lazy"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h2 className="text-[#00418d] font-bold text-base tracking-[0.06em] mb-3 group-hover:text-white transition-colors duration-300">
                  {pillar.title}
                </h2>
                <p className="text-sm text-slate-600 group-hover:text-white/90 leading-relaxed text-justify transition-colors duration-300">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Who We Are Section — balanced side-by-side, zero horizontal gap or scrollbar */}
      <Reveal>
        <section className="w-full bg-white py-10 md:py-12 border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-2">
                  Our Identity
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] tracking-tight mb-4">
                  Who We Are
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 max-w-prose text-justify">
                  We are your partner in skill assessment. Our expertise lies in
                  assessing skill levels in people and quantifying them
                  accurately through secure, proctored evaluations.
                </p>
                <blockquote className="border-l-4 border-[#f73e5d] pl-4 py-1 text-sm sm:text-base italic text-slate-700 mb-3 bg-slate-50 rounded-r-lg">
                  &ldquo;SkillKwiz has a single purpose and that is to create
                  stakeholder value.&rdquo;
                </blockquote>
                <p className="text-sm font-semibold text-[#00418d]">
                  — Venugopal B A
                  <span className="block text-slate-500 font-normal">
                    CEO, SkillKwiz
                  </span>
                </p>
              </div>

              <div className="flex justify-center md:justify-end">
                <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/70 sk-card-shadow p-3 max-w-[400px] w-full">
                  <Image
                    src="/images/aboutpage/aboutus_whoweare.png"
                    alt="SkillKwiz team collaboration"
                    width={579}
                    height={588}
                    loading="lazy"
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* CEO Section */}
      <Reveal>
        <section
          id="leadership"
          className="w-full bg-slate-50/80 py-10 md:py-12 border-y border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="md:col-span-4 flex justify-center">
                <div className="w-full max-w-[270px] rounded-2xl overflow-hidden sk-card-shadow bg-[#f73e5d]">
                  <div className="p-3 pb-0">
                    <Image
                      src="/images/aboutpage/Venugopal.png"
                      alt="Venugopal B A, CEO of SkillKwiz"
                      width={453}
                      height={399}
                      loading="lazy"
                      className="w-full h-auto rounded-t-xl object-cover object-top"
                    />
                  </div>
                  <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-sm uppercase tracking-[0.16em]">
                    Chief Executive Officer
                  </div>
                </div>
              </div>

              <div className="md:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-2">
                  Leadership
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] tracking-tight mb-4">
                  Venugopal B A
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 max-w-prose text-justify">
                  Venugopal B A, a veteran leader in the IT industry with
                  experience spanning 24 years in senior leadership roles, has
                  chosen to take on the mantle of leading SkillKwiz. His
                  understanding of one of the key challenges faced by the
                  services sector gave birth to the vision that is SkillKwiz
                  today.
                </p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-prose text-justify">
                  With a rich background in the technology industry, he aims to
                  establish SkillKwiz as an AI first and foremost company. He is
                  poised to take SkillKwiz to its next level of growth by
                  turning it into a company that is shaped entirely by the
                  market it serves.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Video Section — real video frame thumbnail + clean play overlay */}
      <Reveal>
        <section className="w-full bg-white py-10 md:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-2">
                Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] tracking-tight">
                See SkillKwiz in Action
              </h2>
            </div>
            <AboutVideoPlayer />
          </div>
        </section>
      </Reveal>
    </div>
  );
}
