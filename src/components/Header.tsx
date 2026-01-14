"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/journey", label: "Journey" },
  { href: "/ideas", label: "Usage Ideas" },
  { href: "/pricing", label: "Pricing" },
  { href: "/tutorial", label: "Tutorial" },
  { href: "/news", label: "News" },
  { href: "/honey_gadget", label: "Honey Gadget" },
  { href: "/hive", label: "The Hive" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/shop", label: "Shop" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [honeyBalance] = useState(12);

  return (
    <header className="sticky top-0 z-50 border-b border-amber-200/60 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-amber-800">
          <span className="text-2xl">🐻</span>
          <span>Benji the Bear</span>
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-amber-800/90 hover:text-amber-600"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/wallet"
            className="flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-amber-800"
          >
            <span>🍯</span>
            <span className="font-medium">{honeyBalance}</span>
            <span className="text-amber-600">+</span>
          </Link>
          <Link href="/login" className="btn-honey text-sm">
            Login / Signup
          </Link>
          <button
            type="button"
            className="md:hidden rounded p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-amber-200/60 bg-white px-4 py-3 md:hidden">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="block py-2 text-amber-800"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
