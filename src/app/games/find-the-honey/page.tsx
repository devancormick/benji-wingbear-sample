"use client";

import { useState } from "react";
import Link from "next/link";

export default function FindTheHoneyPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const honeyPosition = 1;

  const handleGuess = (index: number) => {
    if (revealed) return;
    setSelected(index);
    setRevealed(true);
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <Link href="/" className="mb-6 inline-block text-amber-600 hover:underline">← Games</Link>
      <h1 className="mb-2 text-3xl font-bold text-amber-900">Find the Honey</h1>
      <p className="mb-6 text-amber-800">
        Benji hides honey behind one of three versions. Guess correctly to split
        the prize with other winners. New round every 10 minutes — 1 Honey Drop
        to join.
      </p>

      <div className="card-warm mb-6 text-center">
        <p className="mb-4">Where is the honey?</p>
        <div className="flex justify-center gap-4">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleGuess(i)}
              disabled={revealed}
              className={`rounded-xl border-2 p-6 text-4xl transition ${
                revealed && i === honeyPosition
                  ? "border-amber-500 bg-amber-100"
                  : revealed && selected === i && i !== honeyPosition
                  ? "border-red-300 bg-red-50"
                  : "border-amber-200 hover:border-amber-400"
              }`}
            >
              🐻
            </button>
          ))}
        </div>
        {revealed && (
          <p className="mt-4 font-medium text-amber-800">
            {selected === honeyPosition ? "You found the honey! 🍯" : "No honey here. Try again next round!"}
          </p>
        )}
      </div>

      <p className="text-center text-sm text-amber-600">
        Lobby and live chat available in full version. Winners split the pot.
      </p>
    </div>
  );
}
