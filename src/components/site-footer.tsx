import Image from "next/image";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";
import { getCmsContent } from "@/lib/site-content";

export async function SiteFooter() {
  const site = await getCmsContent("site");
  const footer = site.footer;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" href="/">
            <Image className="brand-mark" src="/zicky-logo.png" alt="" width={42} height={42} />
            {footer.brand}
          </Link>
          <p className="footer-copy">{footer.description}</p>
        </div>
        {footer.columns.map((column) => (
          <div key={column.title}>
            <strong>{column.title}</strong>
            <div className="footer-links" style={{ marginTop: 16 }}>
              {column.links.map((item) => (
                <Link key={`${item.label}-${item.href}`} href={item.href}>{item.label}</Link>
              ))}
              {column.note && <span>{column.note}</span>}
            </div>
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>{footer.copyright}</span>
        <span>{footer.legalLinks.join(" · ")}</span>
      </div>
      <a
        className="whatsapp-float"
        href="https://wa.me/917558150574"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp at +91 7558150574"
      >
        <i className="bi bi-whatsapp" aria-hidden="true" />
      </a>
    </footer>
  );
}
