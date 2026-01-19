import Link from "next/link";

export default function HoneyCombsPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <Link href="/" className="mb-6 inline-block text-amber-600 hover:underline">← Games</Link>
      <h1 className="mb-2 text-3xl font-bold text-amber-900">Honey Combs</h1>
      <p className="mb-6 text-amber-800">
        Play Honey Combs to earn Honey Drops. Use your drops for real-world
        prizes like gift cards, fresh flowers, and candy.
      </p>

      <div className="card-warm text-center">
        <div className="mb-4 text-6xl">🔶</div>
        <p className="text-amber-800">
          Honey Combs mini-game: match combs, earn drops, and climb the
          leaderboard. Full version includes rounds and prize payouts.
        </p>
        <button type="button" className="btn-honey mt-6" disabled>
          Join next round (sample)
        </button>
      </div>
    </div>
  );
}
