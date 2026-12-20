import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCmsContent, toPageMetadata } from "@/lib/site-content";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { posts } = await getCmsContent("blog");
  const post = posts.find((article) => article.slug === slug);
  if (!post) return { title: "Article" };
  return toPageMetadata({
    ...post.seo,
    title: post.seo.title || post.title,
    description: post.seo.description || post.intro,
  });
}

export default function BlogArticle({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<div className="site-loading" aria-busy="true" />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}

async function BlogArticleContent({ params }: ArticlePageProps) {
  const { slug } = await params;
  const { posts } = await getCmsContent("blog");
  const post = posts.find((article) => article.slug === slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <article>
          <section className="page-hero">
            <div className="container">
              <div className="eyebrow">{post.category}</div>
              <h1>{post.title}</h1>
              <p className="section-copy">{post.intro}</p>
            </div>
          </section>
          <section className="section">
            <div className="container blog-article-content">
              {post.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- CMS image hosts are admin-configurable.
                <img className="blog-article-image" src={post.imageUrl} alt={post.imageAlt} />
              )}
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p className="section-copy">{section.body}</p>
                </section>
              ))}
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
