import Image from "next/image";
import Link from "next/link";

export function AdminHeader({ title }: { title: string }) {
  return (
    <header className="admin-header" aria-label={`${title} admin navigation`} style={{ height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e5e5e7", background: "white", padding: "0 32px" }}>
      <Link href="/admin" style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 900 }}>
        <Image className="brand-mark" src="/zicky-logo.png" alt="" width={38} height={38} />
        Zicky CMS
      </Link>
      <nav className="admin-header-actions" aria-label="Admin actions">
        <Link href="/admin/content">Content</Link>
        <Link href="/admin/content?section=blog">Blog</Link>
        <Link href="/admin/leads">Enquiries</Link>
        <Link href="/">View website</Link>
        <form action="/api/admin/logout" method="post">
          <button type="submit">Sign out</button>
        </form>
      </nav>
    </header>
  );
}
