"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

type NavigationItem = {
  label: string;
  href: string;
  visible: boolean;
  primary: boolean;
};

export function SiteNavigation({ items }: { items: NavigationItem[] }) {
  const [open, setOpen] = useState(false);
  const visibleItems = items.filter((item) => item.visible);

  return (
    <>
      <nav
        className={`nav-links${open ? " nav-open" : ""}`}
        aria-label="Primary navigation"
        id="primary-navigation"
      >
        {visibleItems.map((item) => (
          <Link
            key={`${item.label}-${item.href}`}
            className={item.primary ? "button button-primary" : undefined}
            href={item.href}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <button
        className="menu-button"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>
    </>
  );
}
