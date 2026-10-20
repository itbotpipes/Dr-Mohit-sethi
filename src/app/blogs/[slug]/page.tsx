import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ArrowLeft, ArrowRight, ShieldAlert, BookOpen } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { BLOG_ARTICLES, BlogArticle } from "@/data/blogsData";

export const instant = false;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found | Mr Mohit Sethi",
    };
  }

  return {
    title: `${article.title} | Mr Mohit Sethi`,
    description: article.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  // Find related articles (excluding the current one)
  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== slug).slice(
    0,
    2
  );

  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white">
        
        {/* Article Header & Navigation */}
        <div className="pt-32 pb-8 sm:pt-36 sm:pb-12 bg-white border-b border-[#0A3562]/10">
          <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
            
            {/* Back link */}
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#038BA3] hover:text-[#0A3562] transition-colors mb-8 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to Insights</span>
            </Link>

            {/* Meta tags */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#0A3562]/70 mb-4">
              <span className="font-bold uppercase tracking-widest text-[#038BA3]">
                {article.category}
              </span>
              <span>·</span>
              <span>{article.readTime}</span>
              <span>·</span>
              <span>{article.reviewDate}</span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.25rem] font-normal tracking-tight text-[#0A3562] leading-[1.14] mb-6 text-balance">
              {article.title}
            </h1>

            {/* Author Attribution */}
            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full bg-[#0A3562]/5 border border-[#0A3562]/15 flex items-center justify-center font-serif font-bold text-sm text-[#0A3562]">
                MS
              </div>
              <div>
                <p className="text-sm font-bold text-[#0A3562] leading-none">
                  {article.author}
                </p>
                <p className="text-xs text-[#038BA3] font-medium mt-1">
                  {article.authorRole}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Hero Image Container */}
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 pt-10 sm:pt-14 pb-8">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-white border border-[#0A3562]/10 shadow-sm">
            <Image
              src={article.heroImage}
              alt={article.heroImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 880px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Long-Form Reading Layout (width: 680-760px) */}
        <article className="max-w-[740px] mx-auto px-6 sm:px-8 py-10">
          
          {/* Lead Paragraph */}
          <p className="font-serif italic text-xl sm:text-2xl text-[#0A3562] leading-relaxed mb-12 border-l-2 border-[#038BA3] pl-6 py-1">
            {article.content.leadParagraph}
          </p>

          {/* Body Sections */}
          <div className="space-y-12">
            {article.content.sections.map((section, idx) => (
              <section key={idx} className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#0A3562] tracking-tight mb-2">
                    {section.heading}
                  </h2>
                  {section.subheading && (
                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#038BA3]">
                      {section.subheading}
                    </p>
                  )}
                </div>

                <div className="space-y-4 text-[17px] text-[#0A3562]/85 leading-[1.75] font-normal">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {section.keyTakeaway && (
                  <div className="p-6 rounded-xl bg-white border border-[#038BA3]/30 shadow-2xs space-y-1 my-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block">
                      Clinical Note
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[#0A3562] leading-relaxed">
                      {section.keyTakeaway}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Clinical Educational Disclaimer */}
          <div className="mt-16 pt-8 border-t border-[#0A3562]/10">
            <div className="flex items-start gap-4 p-5 rounded-xl bg-[#0A3562]/5 border border-[#0A3562]/10 text-xs sm:text-sm text-[#0A3562]/80 leading-relaxed">
              <ShieldAlert className="w-5 h-5 text-[#038BA3] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#0A3562] mb-1">
                  Medical Information Notice
                </p>
                <p>{article.content.clinicalDisclaimer}</p>
              </div>
            </div>
          </div>

          {/* References & Sources */}
          {article.content.references.length > 0 && (
            <div className="mt-10 pt-6 border-t border-[#0A3562]/10 text-xs text-[#0A3562]/70 space-y-2">
              <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#0A3562]">
                <BookOpen className="w-3.5 h-3.5 text-[#038BA3]" />
                <span>Clinical References &amp; Guidelines</span>
              </div>
              <ul className="list-disc pl-5 space-y-1">
                {article.content.references.map((ref, rIdx) => (
                  <li key={rIdx}>{ref}</li>
                ))}
              </ul>
            </div>
          )}

        </article>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="py-16 sm:py-20 bg-white border-t border-[#0A3562]/10">
            <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
              
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-serif text-2xl font-normal text-[#0A3562]">
                  Related Articles
                </h3>
                <Link
                  href="/blogs"
                  className="text-xs font-semibold text-[#038BA3] hover:text-[#0A3562] transition-colors"
                >
                  View all insights →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blogs/${rel.slug}`}
                    className="group block p-6 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#038BA3]/50 transition-all"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#038BA3] block mb-2">
                      {rel.category} · {rel.readTime}
                    </span>
                    <h4 className="font-serif text-lg font-normal text-[#0A3562] group-hover:text-[#038BA3] transition-colors leading-snug mb-2">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-[#0A3562]/75 line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </Link>
                ))}
              </div>

            </div>
          </section>
        )}

        {/* Consultation Closing CTA */}
        <section className="py-20 sm:py-24 bg-[#0A3562] text-white">
          <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-3">
              Consultation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white mb-5">
              Discuss your symptoms with a specialist.
            </h2>
            <p className="text-base text-white/80 leading-relaxed font-light mb-8 max-w-lg mx-auto">
              If you are experiencing persistent foot or ankle discomfort, arrange a clinical consultation for an accurate diagnostic review and tailored management plan.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-white hover:text-[#0A3562] transition-all shadow-xs"
            >
              <span>Request an Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
