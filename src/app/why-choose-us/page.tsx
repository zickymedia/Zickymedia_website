import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCmsContent, toPageMetadata } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCmsContent("why");
  return toPageMetadata(seo);
}

export default function WhyChooseUsPage() {
  return (
    <Suspense fallback={<div className="site-loading" aria-busy="true" />}>
      <WhyChooseUsPageContent />
    </Suspense>
  );
}

async function WhyChooseUsPageContent() {
  const content = await getCmsContent("why");
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="container">
            <div className="eyebrow">{content.hero.eyebrow}</div>
            <h1>{content.hero.title}</h1>
            <p className="section-copy">{content.hero.copy}</p>
          </div>
        </section>
        <section className="section">
          <div className="container cards-grid">
            {content.cards.map((card) => (
              <article className="card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
