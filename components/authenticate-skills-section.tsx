import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-14 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left 2 images — both clearly visible, zero overlap */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="group relative aspect-[2/3] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover transition-[transform,box-shadow] duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working on technical assessment"
                fill
                sizes="(max-width: 1024px) 45vw, 210px"
                loading="lazy"
                className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="group relative aspect-[2/3] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover transition-[transform,box-shadow] duration-300 hover:-translate-y-1 mt-4 sm:mt-6">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Candidate in secure technology assessment environment"
                fill
                sizes="(max-width: 1024px) 45vw, 210px"
                loading="lazy"
                className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="lg:col-span-4 text-center px-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-3">
              Verified Evaluation
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] tracking-tight text-balance mb-4 leading-tight">
              Authenticate Skills, Simplify Hiring
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-prose mx-auto text-justify">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right 2 images — both clearly visible, zero overlap */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="group relative aspect-[2/3] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover transition-[transform,box-shadow] duration-300 hover:-translate-y-1 mt-4 sm:mt-6">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional completing digital assessment"
                fill
                sizes="(max-width: 1024px) 45vw, 210px"
                loading="lazy"
                className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="group relative aspect-[2/3] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover transition-[transform,box-shadow] duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Candidate reviewing verified assessment metrics"
                fill
                sizes="(max-width: 1024px) 45vw, 210px"
                loading="lazy"
                className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
