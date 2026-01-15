"use client";

import { useState } from "react";

const items = [
  {
    q: "What is Benji the Bear?",
    a: "Benji the Bear is an animated character who delivers personalized messages on our website. You can also send physical items, like chocolates, flowers, postcards, and more!",
  },
  {
    q: "How does it work?",
    a: "You use the on-site currency of Honey Drops to spend on services and items for Benji to deliver messages through animations or for him to send things physically in the mail!",
  },
  {
    q: "What are Honey Drops?",
    a: "Honey Drops are the currency used to interact with Benji and our services/products offered on our site.",
  },
  {
    q: "How do I buy and add Honey Drops?",
    a: "You can buy Honey Drops on our website. Locate the '+' button next to your honey jar wallet in the top right corner on desktop and at the bottom of the menu on mobile.",
  },
  {
    q: "What is the leaderboard?",
    a: "The leaderboard rewards use on the website with custom prizes, both physical and digital. You earn points for messages you receive and for physical items sent to you.",
  },
  {
    q: "What is the Hive feed?",
    a: "The Hive is Benji's social feed, where you can see game results, share messages, and see popular posts. It has a Following section and a For You Page based on what's trending.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-2xl space-y-2">
      {items.map(({ q, a }, i) => (
        <div
          key={i}
          className="rounded-xl border border-amber-200/60 bg-white overflow-hidden"
        >
          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-amber-900 hover:bg-amber-50/50"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            {q}
            <span className="text-amber-600">
              {openIndex === i ? "−" : "+"}
            </span>
          </button>
          {openIndex === i && (
            <div className="border-t border-amber-100 px-4 py-3 text-amber-800">
              {a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
