export default function IdeasPage() {
  const ideas = [
    "Send a compliment to a crush without revealing who sent it",
    "Use the rescue call for a graceful exit from a date",
    "Send fresh flowers to someone via their public profile—no address needed",
    "Play Find the Honey or Trivia to earn Honey Drops for real prizes",
    "Share your best Benji replays on the Hive feed",
    "Use Date Queues for conversation starters",
    "Send a physical envelope with stickers or postcards through Benji",
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Usage Ideas</h1>
      <p className="mb-8 text-amber-800">
        Here are some ways people use Benji the Bear to connect, have fun, and
        stay safe.
      </p>
      <ul className="space-y-4">
        {ideas.map((idea, i) => (
          <li key={i} className="card-warm flex items-start gap-3">
            <span className="text-2xl">🐻</span>
            <span className="text-amber-800">{idea}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
