import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCmsContent, toPageMetadata } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCmsContent("contact");
  return toPageMetadata(seo);
}

type ContactPageProps = {
  searchParams: Promise<{ status?: string | string[] }>;
};

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <Suspense fallback={<div className="site-loading" aria-busy="true" />}>
      <ContactPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ContactPageContent({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const status = Array.isArray(params.status) ? params.status[0] : params.status;
  const content = await getCmsContent("contact");
  const { hero, introduction, form } = content;
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="container">
            <div className="eyebrow">{hero.eyebrow}</div>
            <h1>{hero.title}</h1>
            <p className="section-copy">{hero.copy}</p>
          </div>
        </section>
        <section className="section">
          <div className="container split">
            <div>
              <h2 className="section-title">{introduction.title}</h2>
              <p className="section-copy">{introduction.copy}</p>
            </div>
            <form className="form-grid card" action="/api/contact" method="post">
              <div className="field">
                <label htmlFor="name">{form.nameLabel}</label>
                <input id="name" name="name" required />
              </div>
              <div className="field">
                <label htmlFor="email">{form.emailLabel}</label>
                <input id="email" name="email" type="email" required />
              </div>
              <div className="field">
                <label htmlFor="phone">{form.phoneLabel}</label>
                <input id="phone" name="phone" />
              </div>
              <div className="field">
                <label htmlFor="company">{form.companyLabel}</label>
                <input id="company" name="company" />
              </div>
              <div className="field full">
                <label htmlFor="service">{form.serviceLabel}</label>
                <select id="service" name="service">
                  {form.serviceOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="field full">
                <label htmlFor="message">{form.messageLabel}</label>
                <textarea id="message" name="message" required />
              </div>
              {status === "sent" && (
                <p className="contact-form-message" role="status">
                  Thanks for reaching out. Your enquiry has been received, and our team will be in touch shortly.
                </p>
              )}
              <div className="field full">
                <button className="button button-primary" type="submit">{form.submitLabel}</button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
