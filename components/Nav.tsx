"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const links = [
  { label: "Studio", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-bg/70 border-b border-border">
      <div className="max-w-[1160px] mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <img src="/assets/zt-logo-blue.png" alt="ZTverse" className="h-10 w-auto object-contain" />
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted hover:text-ink transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold"
          >
            Start a Project <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
