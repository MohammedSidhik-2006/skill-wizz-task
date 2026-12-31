import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    alt: "Animated books icon representing the Skill Library",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    alt: "Animated shield icon representing Secure Testing",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition and periodic validation throughout the test.",
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    alt: "Animated pricing icon representing Flexible Pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden bg-[#041a4a]">
      {/* Continuous unbroken dark blue plexus background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#041a4a]/50" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(195,223,255,0.45) 0%, transparent 55%)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f6c648] mb-3">
            Platform Advantages
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>
            ?
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            Discover our unique value propositions designed to enhance your
            recruitment strategy and experience the difference SkillKwiz can
            make in your organization.
          </p>
        </div>

        {/* Clean non-overlapping responsive 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 mb-10 items-stretch">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-white rounded-2xl p-6 sm:p-7 text-gray-900 flex flex-col items-center text-center ring-1 ring-white/40 shadow-[0_14px_34px_-12px_rgba(4,26,74,0.45)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(4,26,74,0.55)]"
            >
              <div className="w-16 h-16 bg-[#e6f2ff] ring-1 ring-[#c3dfff] rounded-2xl flex items-center justify-center overflow-hidden mb-5 shrink-0 transition-transform duration-250 group-hover:scale-105">
                <Image
                  src={feature.icon}
                  alt={feature.alt}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="w-14 h-14 object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold tracking-tight mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed text-justify">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-xl mx-auto mb-7 text-sm sm:text-base text-white/85 leading-relaxed">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f6c648] hover:bg-[#eab730] active:scale-[0.98] text-[#041a4a] px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-[background-color,transform,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
