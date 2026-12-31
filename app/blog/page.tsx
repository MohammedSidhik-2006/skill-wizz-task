"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDownToLine } from "lucide-react";

const SAMPLE_DOC_URL = "/downloads/skillkwiz-sample-document.pdf";

const featuredPosts = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
  },
];

const secondaryPosts = [
  {
    img: "/images/blogpage/4.png",
    alt: "Tech skills",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
  },
  {
    img: "/images/blogpage/5.png",
    alt: "Learning motivation",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
  },
];

const knowledgeArticles = [
  {
    img: "/images/blogpage/6.png",
    alt: "Online learning",
    tag: "Trends to Watch in 2025",
    title: "The Future of Online Learning",
  },
  {
    img: "/images/blogpage/7.png",
    alt: "Career skills",
    tag: "Career Growth",
    title: "5 Essential Skills to Boost Your Career in 2025",
  },
  {
    img: "/images/blogpage/8.png",
    alt: "Gamification",
    tag: "Engagement Insights",
    title: "How Gamification Enhances Learning & Engagement",
  },
  {
    img: "/images/blogpage/1.png",
    alt: "Verified hiring teams",
    tag: "Talent Strategy",
    title: "Building Future-Ready Teams Through Verified Skills",
  },
  {
    img: "/images/blogpage/4.png",
    alt: "Microlearning",
    tag: "Learning Design",
    title: "The Power of Microlearning",
  },
  {
    img: "/images/blogpage/2.png",
    alt: "Learning revolution",
    tag: "Modern Recruitment",
    title: "Revolutionizing the Way We Assess Talent",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full bg-white pt-24 pb-12 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <section className="mb-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-2.5">
              SkillKwiz Resources
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#00418d] tracking-tight text-balance mb-3">
              Mastering Knowledge &amp; Growth
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              In a world of constant change, continuous learning is the key to
              success. Explore insights on upskilling, assessments, and hiring.
            </p>
          </div>

          {/* Animated Indicator Bars */}
          <div className="flex justify-center gap-2 mb-9" aria-hidden="true">
            {featuredPosts.map((post, index) => (
              <div
                key={post.title}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  hoveredIndex === index
                    ? "w-28 sm:w-40 bg-[#00418d]"
                    : "w-14 sm:w-20 bg-[#c3dfff]"
                }`}
              />
            ))}
          </div>

          {/* Featured Blog Posts — consistent aspect ratio & equal heights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredPosts.map((post, index) => (
              <article
                key={post.title}
                className="flex flex-col h-full group rounded-2xl overflow-hidden border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover hover:-translate-y-1 transition-[transform,box-shadow] duration-250 bg-white"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h2 className="text-lg font-bold text-slate-900 mb-3 leading-snug">
                    {post.title}
                  </h2>
                  <a
                    href={SAMPLE_DOC_URL}
                    download="skillkwiz-sample-document.pdf"
                    className="mt-auto text-sm text-[#00418d] font-semibold hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>{post.subtitle}</span>
                    <ArrowDownToLine className="w-3.5 h-3.5 shrink-0 opacity-75" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Secondary Blog Posts */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 items-stretch">
          {secondaryPosts.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col h-full rounded-2xl overflow-hidden border border-slate-200/80 sk-card-shadow hover:sk-card-shadow-hover hover:-translate-y-1 transition-[transform,box-shadow] duration-250 bg-white"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <Image
                  src={post.img}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                  {post.title}
                </h2>
                <a
                  href={SAMPLE_DOC_URL}
                  download="skillkwiz-sample-document.pdf"
                  className="mt-auto text-sm text-[#00418d] font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  <span>{post.subtitle}</span>
                  <ArrowDownToLine className="w-3.5 h-3.5 shrink-0 opacity-75" />
                </a>
              </div>
            </article>
          ))}
        </section>

        {/* Latest Insights & Trends */}
        <section className="pt-8 border-t border-slate-100">
          <div className="max-w-2xl mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f73e5d] mb-2">
              Knowledge Library
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] tracking-tight mb-2.5">
              Latest Insights &amp; Trends
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-justify">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower your
              personal and professional journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {knowledgeArticles.map((article) => (
              <article
                key={article.title}
                className="group flex items-center gap-4 p-4 rounded-2xl border border-slate-200/80 hover:border-[#c3dfff] sk-card-shadow hover:sk-card-shadow-hover transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 bg-white"
              >
                <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-100">
                  <Image
                    src={article.img}
                    alt={article.alt}
                    fill
                    sizes="96px"
                    loading="lazy"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                    {article.tag}
                  </p>
                  <a
                    href={SAMPLE_DOC_URL}
                    download="skillkwiz-sample-document.pdf"
                    className="text-base sm:text-[17px] font-bold text-[#00418d] hover:underline leading-snug block"
                  >
                    {article.title}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
