"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { BLOG_ARTICLES, BLOG_CATEGORIES, BlogArticle } from "@/data/blogsData";

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Articles");

  const filteredArticles =
    selectedCategory === "All Articles"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((item) => item.category === selectedCategory);

  const featuredArticle: BlogArticle = filteredArticles[0] || BLOG_ARTICLES[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white">
        
        {/* SECTION A — Editorial Hero */}
        <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-40 lg:pb-24 bg-white border-b border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3]">
                  Clinical Journal
                </span>
                <div className="w-8 h-[2px] bg-[#038BA3]" aria-hidden="true" />
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-normal tracking-tight text-[#0A3562] leading-[1.1] mb-6 text-balance">
                Insights &amp; perspectives.
              </h1>

              <p className="text-base sm:text-lg text-[#0A3562]/80 leading-relaxed font-normal max-w-xl">
                Thoughtful articles about foot and ankle health, orthopaedic care and informed treatment decisions.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION D — Category Filtering Navigation */}
        <section className="bg-white border-b border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto py-4 scrollbar-none">
              {BLOG_CATEGORIES.map((cat) => {
                const isActive = cat === selectedCategory;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] transition-all cursor-pointer focus:outline-hidden ${
                      isActive
                        ? "bg-[#0A3562] text-white font-semibold"
                        : "text-[#0A3562]/70 hover:text-[#0A3562] hover:bg-[#0A3562]/5 font-medium"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION B — Featured Article (Open & Refined Composition) */}
        {featuredArticle && (
          <section className="py-16 sm:py-24 bg-white border-b border-[#0A3562]/10">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                
                {/* Left Column (55-60% - col-span-7): Large Cropped Image */}
                <div className="lg:col-span-7">
                  <Link
                    href={`/blogs/${featuredArticle.slug}`}
                    className="block relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-white border border-[#0A3562]/10 shadow-xs group"
                  >
                    <Image
                      src={featuredArticle.heroImage}
                      alt={featuredArticle.heroImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 720px"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0A3562]/5 group-hover:bg-transparent transition-colors" />
                  </Link>
                </div>

                {/* Right Column (40-45% - col-span-5): Meta & Excerpt */}
                <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#038BA3]">
                      Featured · {featuredArticle.category}
                    </span>
                    <span className="text-xs text-[#0A3562]/50">·</span>
                    <span className="text-xs text-[#0A3562]/60">
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <Link href={`/blogs/${featuredArticle.slug}`} className="group">
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-[#0A3562] leading-[1.2] group-hover:text-[#038BA3] transition-colors text-balance">
                      {featuredArticle.title}
                    </h2>
                  </Link>

                  <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/blogs/${featuredArticle.slug}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#038BA3] hover:text-[#0A3562] transition-colors group"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* SECTION C — Article Collection (Asymmetric Editorial Grid) */}
        {remainingArticles.length > 0 && (
          <section className="py-20 sm:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
              
              <div className="max-w-xl mb-12">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-2">
                  Archive
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#0A3562] tracking-tight">
                  Further educational articles.
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
                {remainingArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="flex flex-col group space-y-4"
                  >
                    <Link
                      href={`/blogs/${article.slug}`}
                      className="block relative aspect-[16/10] rounded-xl overflow-hidden bg-white border border-[#0A3562]/10 shadow-2xs"
                    >
                      <Image
                        src={article.heroImage}
                        alt={article.heroImageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex items-center gap-2 text-[11px] text-[#0A3562]/60 font-medium">
                      <span className="font-bold text-[#038BA3] uppercase tracking-wider">
                        {article.category}
                      </span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <Link href={`/blogs/${article.slug}`}>
                      <h4 className="font-serif text-xl font-normal text-[#0A3562] leading-snug group-hover:text-[#038BA3] transition-colors">
                        {article.title}
                      </h4>
                    </Link>

                    <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal flex-1">
                      {article.excerpt}
                    </p>

                    <Link
                      href={`/blogs/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#038BA3] hover:text-[#0A3562] transition-colors pt-1"
                    >
                      <span>Read Insight</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </article>
                ))}
              </div>

            </div>
          </section>
        )}

      </main>

      <SiteFooter />
    </>
  );
}
