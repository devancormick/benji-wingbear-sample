"use client";

import Link from "next/link";

const products = [
  { id: "1", name: "Benji 3D", price: 15, description: "Limited edition figure with rarity.", image: "🐻" },
  { id: "2", name: "Fresh Flowers", price: 12, description: "Send flowers without an address.", image: "🌸" },
  { id: "3", name: "Compliment by Benji", price: 2, description: "Benji says your message with an animation.", image: "💬" },
  { id: "4", name: "Physical Envelope", price: 14, description: "Stickers, postcards, or small gifts in the mail.", image: "✉️" },
];

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-amber-900">Benji the Bear Shop</h1>
      <p className="mb-8 text-amber-800">
        Make Benji part of your life. Send gifts, messages, and physical items.
      </p>

      <div className="mb-12 rounded-2xl bg-amber-100/80 p-8 text-center">
        <h2 className="mb-2 text-xl font-semibold text-amber-900">Explore The Benjiverse</h2>
        <p className="text-amber-800">Why stop at watching animations when you can have Benji with you in real life!</p>
      </div>

      <h2 className="mb-6 text-xl font-semibold text-amber-900">Featured Products</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <Link
            key={p.id}
            href={`/shop/${p.id}`}
            className="card-warm block transition hover:shadow-md"
          >
            <div className="mb-4 text-5xl">{p.image}</div>
            <h3 className="font-semibold text-amber-900">{p.name}</h3>
            <p className="mt-1 text-sm text-amber-700">${p.price}.00</p>
            <p className="mt-2 text-sm text-amber-800">{p.description}</p>
            <span className="mt-4 inline-block text-amber-600 hover:underline">Buy Now →</span>
          </Link>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-amber-200/60 bg-amber-50/80 p-8 text-center">
        <h2 className="mb-2 text-xl font-semibold text-amber-900">Join the Benji Family</h2>
        <p className="mb-4 text-amber-800">Be the first to access new merch, drops, and special surprises!</p>
        <form onSubmit={(e) => e.preventDefault()} className="flex justify-center gap-2">
          <input
            type="email"
            placeholder="your@email.com"
            className="rounded-lg border border-amber-300 px-3 py-2"
          />
          <button type="submit" className="btn-honey text-sm">Sign Me Up</button>
        </form>
      </section>
    </div>
  );
}
