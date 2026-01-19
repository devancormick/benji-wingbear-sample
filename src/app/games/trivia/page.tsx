"use client";

import { useState } from "react";
import Link from "next/link";

const sampleQuestion = {
  q: "What do Honey Drops buy you on Benji?",
  options: ["Only digital messages", "Messages, gifts, and game entries", "Only physical gifts", "Nothing"],
  correct: 1,
};

export default function TriviaPage() {
  const [answered, setAnswered] = useState<number | null>(null);
  const [teamReady] = useState(false);

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <Link href="/" className="mb-6 inline-block text-amber-600 hover:underline">← Games</Link>
      <h1 className="mb-2 text-3xl font-bold text-amber-900">Benji Trivia</h1>
      <p className="mb-6 text-amber-800">
        Trivia runs every hour. Form a team of two and agree on answers. 1 Honey
        Drop to join. 10–15 seconds per question.
      </p>

      <div className="card-warm mb-6">
        {!teamReady ? (
          <p className="text-center text-amber-800">Invite a friend to form a team of 2, or join the lobby to find a partner.</p>
        ) : (
          <>
            <p className="mb-4 font-medium text-amber-900">{sampleQuestion.q}</p>
            <div className="space-y-2">
              {sampleQuestion.options.map((opt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setAnswered(i)}
                  disabled={answered !== null}
                  className={`block w-full rounded-lg border-2 p-3 text-left ${
                    answered === i
                      ? i === sampleQuestion.correct
                        ? "border-green-500 bg-green-50"
                        : "border-red-400 bg-red-50"
                      : "border-amber-200 hover:border-amber-400"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {answered !== null && (
              <p className="mt-4 font-medium text-amber-800">
                {answered === sampleQuestion.correct ? "Correct! 🍯" : "Wrong — better luck next round!"}
              </p>
            )}
          </>
        )}
      </div>

      <p className="text-center text-sm text-amber-600">
        Winners are shown in the Hive. Full game: lobby, teams, and timed rounds.
      </p>
    </div>
  );
}
