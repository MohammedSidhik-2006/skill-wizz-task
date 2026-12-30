import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-14 md:py-20 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left tech photo — cleanly framed, un-obscured */}
          <div className="md:col-span-4 flex justify-center">
            <div className="group relative w-full max-w-[290px] aspect-[2/3] rounded-2xl overflow-hidden border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover transition-[transform,box-shadow] duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_5.png"
                alt="Professional taking a digital skill assessment on a tablet"
                fill
                sizes="(max-width: 768px) 290px, 320px"
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="md:col-span-4 text-center px-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-3">
              Verified Evaluation
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] tracking-tight text-balance mb-4 leading-tight">
              Authenticate Skills, Simplify Hiring
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-prose mx-auto">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right tech photo — cleanly framed, un-obscured */}
          <div className="md:col-span-4 flex justify-center">
            <div className="group relative w-full max-w-[290px] aspect-[2/3] rounded-2xl overflow-hidden border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover transition-[transform,box-shadow] duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_6.png"
                alt="Candidate reviewing digital assessment metrics"
                fill
                sizes="(max-width: 768px) 290px, 320px"
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
