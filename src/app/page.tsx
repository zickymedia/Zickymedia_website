import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BarChart3,
  Megaphone,
  Search,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCmsContent, toPageMetadata } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCmsContent("home");
  return toPageMetadata(seo);
}

export default function Home() {
  return (
    <Suspense fallback={<div className="site-loading" aria-busy="true" />}>
      <HomePageContent />
    </Suspense>
  );
}

async function HomePageContent() {
  const [content, blog] = await Promise.all([
    getCmsContent("home"),
    getCmsContent("blog"),
  ]);
  const { hero, services, stats, approach, process, testimonials, blogSection, cta } = content;
  const serviceIcons: Record<string, typeof Search> = {
    search: Search,
    paid: Megaphone,
    content: Sparkles,
  };

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">{hero.eyebrow}</div>
              <h1>
                {hero.title} <span>{hero.accent}</span>
              </h1>
              <p className="hero-copy">{hero.copy}</p>
              <div className="hero-actions">
                {hero.actions.map((action) => (
                  <Link
                    className={`button ${action.primary ? "button-primary" : "button-secondary"}`}
                    href={action.href}
                    key={`${action.label}-${action.href}`}
                  >
                    {action.label}
                    {action.primary && <ArrowRight size={17} />}
                  </Link>
                ))}
              </div>
            </div>
            <div className="hero-visual" aria-label="Marketing growth illustration">
              {hero.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- CMS image hosts are admin-configurable.
                <img className="hero-image" src={hero.imageUrl} alt={hero.imageAlt} />
              ) : (
                <div className="visual-card">
                  <div className="growth-panel">
                  <span>{hero.visualLabel}</span>
                  <strong>{hero.visualStat}</strong>
                  </div>
                  <div className="chart-bars"><i /><i /><i /><i /></div>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="section" id="services">
          <div className="container">
            <div className="eyebrow">{services.eyebrow}</div>
            <h2 className="section-title">{services.title}</h2>
            <p className="section-copy">{services.copy}</p>
            <div className="cards-grid">
              {services.cards.map((card) => {
                const Icon = serviceIcons[card.icon] ?? Sparkles;
                return (
                  <article className="card" key={card.title}>
                    <div className="card-icon"><Icon size={22} /></div>
                    <h3>{card.title}</h3>
                    <p>{card.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="stats section">
          <div className="container stats-grid">
            {stats.map((stat) => (
              <div className="stat" key={`${stat.value}-${stat.label}`}>
                <strong>{stat.value}</strong><span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="container split">
            <div>
              <div className="eyebrow">{approach.eyebrow}</div>
              <h2 className="section-title">{approach.title}</h2>
              <p className="section-copy">{approach.copy}</p>
              <div className="feature-list">
                {approach.features.map((feature) => (
                  <div className="feature-item" key={feature.title}>
                    <i>✓</i>
                    <span><strong>{feature.title}</strong><br />{feature.copy}</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="card"
              style={{
                minHeight: 380,
                background: "#191919",
                color: "white",
                display: "grid",
                alignContent: "end",
              }}
            >
              <BarChart3 size={50} color="#B22217" />
              <h3 style={{ fontSize: 30 }}>{approach.panelTitle}</h3>
              <p style={{ color: "#aaaab0" }}>{approach.panelCopy}</p>
            </div>
          </div>
        </section>
        <section className="section" style={{ background: "white" }}>
          <div className="container">
            <div className="eyebrow">{process.eyebrow}</div>
            <h2 className="section-title">{process.title}</h2>
            <div className="process-grid">
              {process.steps.map((step, index) => (
                <article className="process" key={step.title}>
                  <span className="process-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        {testimonials.items.length > 0 && (
          <section className="section testimonials-section" aria-labelledby="testimonials-title">
            <div className="container">
              <div className="eyebrow">{testimonials.eyebrow}</div>
              <h2 className="section-title" id="testimonials-title">{testimonials.title}</h2>
              <p className="section-copy">{testimonials.copy}</p>
              <div className="testimonials-grid">
                {testimonials.items.map((testimonial, index) => (
                  <article className="testimonial-card" key={`${testimonial.name}-${index}`}>
                    <span className="testimonial-mark" aria-hidden="true">“</span>
                    <blockquote>{testimonial.quote}</blockquote>
                    <div className="testimonial-author">
                      {testimonial.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element -- CMS image hosts are admin-configurable.
                        <img
                          className="testimonial-avatar"
                          src={testimonial.imageUrl}
                          alt={testimonial.imageAlt}
                        />
                      ) : (
                        <span className="testimonial-avatar testimonial-avatar-fallback" aria-hidden="true">
                          {testimonial.name.trim().charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div>
                        <strong>{testimonial.name}</strong>
                        <span>
                          {[testimonial.role, testimonial.company].filter(Boolean).join(" · ")}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="section" id="featured-blog" aria-labelledby="featured-blog-title">
          <div className="container">
            <div className="eyebrow">{blogSection.eyebrow}</div>
            <h2 className="section-title" id="featured-blog-title">{blogSection.title}</h2>
            <p className="section-copy">{blogSection.copy}</p>
            {blog.posts.length > 0 ? (
              <div className="cards-grid">
                {blog.posts.slice(0, 3).map((post) => (
                  <article className="card" key={post.slug}>
                    {post.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element -- CMS image hosts are admin-configurable.
                      <img className="blog-card-image" src={post.imageUrl} alt={post.imageAlt} />
                    )}
                    <span className="eyebrow">{post.category}</span>
                    <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                    <p>{post.excerpt}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="section-copy">New insights will appear here soon.</p>
            )}
            <div className="blog-section-action">
              <Link className="button button-secondary" href={blogSection.linkHref}>
                {blogSection.linkLabel}
              </Link>
            </div>
          </div>
        </section>
        <section className="cta-band">
          <div className="container">
            <div className="eyebrow" style={{ color: "#f6bdb7" }}>{cta.eyebrow}</div>
            <h2>{cta.title}</h2>
            <Link className="button" href={cta.linkHref}>
              {cta.linkLabel} <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
