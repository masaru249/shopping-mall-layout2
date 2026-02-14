"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";

const navLinks = [
  { label: "NEW", href: "#" },
  { label: "CLOTHING", href: "#" },
  { label: "BAGS", href: "#" },
  { label: "ACCESSORIES", href: "#" },
  { label: "LIFESTYLE", href: "#" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs tracking-[0.15em] text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-serif text-2xl tracking-[0.2em] text-foreground lg:text-3xl"
        >
          MAISON
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-5">
          <button type="button" aria-label="Search" className="text-foreground/70 transition-colors hover:text-foreground">
            <Search size={20} />
          </button>
          <button type="button" aria-label="Account" className="hidden md:block text-foreground/70 transition-colors hover:text-foreground">
            <User size={20} />
          </button>
          <button type="button" aria-label="Cart" className="relative text-foreground/70 transition-colors hover:text-foreground">
            <ShoppingBag size={20} />
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[10px] text-background">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-border bg-background px-4 py-6" aria-label="Mobile navigation">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm tracking-[0.15em] text-foreground/80 transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-border pt-4">
              <Link
                href="#"
                className="flex items-center gap-2 text-sm text-foreground/80"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User size={18} />
                My Account
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
