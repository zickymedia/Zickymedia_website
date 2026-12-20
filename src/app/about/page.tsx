import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCmsContent, toPageMetadata } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCmsContent("about");
  return toPageMetadata(seo);
}

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="site-loading" aria-busy="true" />}>
      <AboutPageContent />
    </Suspense>
  );
}

async function AboutPageContent() {
  const content = await getCmsContent("about");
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
          <div className="container split">
            <div>
              <h2 className="section-title">{content.approach.title}</h2>
              <p className="section-copy">{content.approach.copy}</p>
            </div>
            <div className="card">
              <h3>{content.principlesTitle}</h3>
              <div className="feature-list">
                {content.principles.map((principle, index) => (
                  <div className="feature-item" key={`${principle}-${index}`}>
                    <i>{index + 1}</i><span>{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
