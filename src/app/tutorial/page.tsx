export default function TutorialPage() {
  const steps = [
    "Create an account and log in",
    "Add Honey Drops to your wallet",
    "Visit the Shop or Benji page to send a message or gift",
    "Share your public profile link so others can send you gifts anonymously",
    "Play games to earn more Honey Drops and climb the leaderboard",
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Tutorial</h1>
      <p className="mb-8 text-amber-800">
        Get started with Benji the Bear in a few simple steps.
      </p>
      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li key={i} className="card-warm flex items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white font-bold">
              {i + 1}
            </span>
            <span className="text-amber-800">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
