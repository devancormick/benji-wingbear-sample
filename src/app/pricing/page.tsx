export default function PricingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Pricing & Honey Drops</h1>
      <p className="mb-8 text-amber-800">
        Honey Drops are the on-site currency. Each drop costs the same, and you
        can add as many as you want at a time. Use them for messages, physical
        gifts, and game entries.
      </p>
      <div className="card-warm mb-8">
        <h2 className="mb-4 text-xl font-semibold text-amber-900">How to add Honey Drops</h2>
        <p className="text-amber-800">
          Click the "+" next to your honey jar in the header (or open the
          Wallet page) and choose how many drops to add. Payment options include
          card and other secure methods.
        </p>
      </div>
      <div className="card-warm">
        <h2 className="mb-4 text-xl font-semibold text-amber-900">What you can spend them on</h2>
        <ul className="list-inside list-disc space-y-2 text-amber-800">
          <li>Digital messages and compliments delivered by Benji</li>
          <li>Physical gifts (flowers, postcards, chocolates, etc.)</li>
          <li>Game entries (Find the Honey, Trivia, Honey Combs)</li>
          <li>Leaderboard and community features</li>
        </ul>
      </div>
    </div>
  );
}
