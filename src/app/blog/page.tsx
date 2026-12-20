import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCmsContent, toPageMetadata } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCmsContent("blog");
  return toPageMetadata(seo);
}

export default function BlogPage() {
  return (
    <Suspense fallback={<div className="site-loading" aria-busy="true" />}>
      <BlogPageContent />
    </Suspense>
  );
}

async function BlogPageContent() {
  const content = await getCmsContent("blog");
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
            {content.posts.map((post) => (
              <article className="card" key={post.slug}>
                {post.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element -- CMS image hosts are admin-configurable.
                  <img className="blog-card-image" src={post.imageUrl} alt={post.imageAlt} />
                )}
                <span className="eyebrow">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link className="button button-secondary" href={`/blog/${post.slug}`}>
                  {content.readMoreLabel}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
