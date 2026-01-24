"use client";

import Link from "next/link";

const company = [
  { href: "/news", label: "News" },
];
const whyBenji = [
  { href: "/ideas", label: "Usage Ideas" },
  { href: "/journey", label: "Journey" },
];
const info = [
  { href: "/pricing", label: "Honey Drops" },
  { href: "/pricing", label: "Pricing" },
  { href: "/tutorial", label: "Tutorial" },
  { href: "/api", label: "API" },
];
const contact = [
  { href: "mailto:support@example.com", label: "Contact Support" },
  { href: "/information", label: "Help" },
  { href: "/information#faq", label: "FAQ" },
];
const legal = [
  { href: "/refund", label: "Refund Policy" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/accessibility", label: "Accessibility" },
];

export function Footer() {
  return (
    <footer className="border-t border-amber-200/60 bg-amber-100/50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium text-amber-900">Subscribe to our Newsletter</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="rounded-lg border border-amber-300 px-3 py-2 text-sm"
            />
            <button type="submit" className="btn-honey text-sm">
              SUBSCRIBE
            </button>
          </form>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-5">
          <div>
            <h3 className="mb-3 font-semibold text-amber-900">Company</h3>
            <ul className="space-y-1">
              {company.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-amber-800 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-amber-900">Why Benji?</h3>
            <ul className="space-y-1">
              {whyBenji.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-amber-800 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-amber-900">Info</h3>
            <ul className="space-y-1">
              {info.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-amber-800 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-amber-900">Contact</h3>
            <ul className="space-y-1">
              {contact.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-amber-800 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-amber-900">Legal</h3>
            <ul className="space-y-1">
              {legal.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-amber-800 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-amber-200/60 pt-8">
          <span className="text-amber-700">Download:</span>
          <a
            href="https://apps.apple.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-800 hover:underline"
          >
            App Store
          </a>
          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-800 hover:underline"
          >
            Google Play
          </a>
          <span className="text-amber-600">|</span>
          <a href="#" className="text-amber-800 hover:underline">Facebook</a>
          <a href="#" className="text-amber-800 hover:underline">Instagram</a>
          <a href="#" className="text-amber-800 hover:underline">Snapchat</a>
          <a href="#" className="text-amber-800 hover:underline">X</a>
          <a href="#" className="text-amber-800 hover:underline">YouTube</a>
        </div>

        <p className="mt-6 text-center text-sm text-amber-700">
          wingman · WingBEAR
        </p>
      </div>
    </footer>
  );
}
