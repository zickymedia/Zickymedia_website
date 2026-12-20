import Image from "next/image";
import Link from "next/link";
import { getCmsContent } from "@/lib/site-content";
import { SiteNavigation } from "@/components/site-navigation";

export async function SiteHeader() {
  const site = await getCmsContent("site");
  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="brand" href="/" aria-label="Zicky Media home">
          <Image className="brand-mark" src="/zicky-logo.png" alt="" width={42} height={42} />
          {site.footer.brand}
        </Link>
        <SiteNavigation items={site.navigation} />
      </div>
    </header>
  );
}
