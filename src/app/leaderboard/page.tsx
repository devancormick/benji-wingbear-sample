import Link from "next/link";

const daily = [
  { rank: 1, user: "honey_queen", points: 420 },
  { rank: 2, user: "benji_fan", points: 380 },
  { rank: 3, user: "wingbear_nate", points: 350 },
];
const weekly = [
  { rank: 1, user: "honey_queen", points: 2100 },
  { rank: 2, user: "benji_fan", points: 1890 },
  { rank: 3, user: "wingbear_nate", points: 1650 },
];

export default function LeaderboardPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Leaderboard</h1>
      <p className="mb-8 text-amber-800">
        Earn points for messages you receive and for physical items sent to you.
        Daily and weekly leaderboards with custom prizes.
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="card-warm">
          <h2 className="mb-4 text-xl font-semibold text-amber-900">Daily</h2>
          <ul className="space-y-2">
            {daily.map(({ rank, user, points }) => (
              <li key={user} className="flex justify-between">
                <span className="text-amber-800">#{rank} @{user}</span>
                <span className="font-medium text-amber-700">{points} pts</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card-warm">
          <h2 className="mb-4 text-xl font-semibold text-amber-900">Weekly</h2>
          <ul className="space-y-2">
            {weekly.map(({ rank, user, points }) => (
              <li key={user} className="flex justify-between">
                <span className="text-amber-800">#{rank} @{user}</span>
                <span className="font-medium text-amber-700">{points} pts</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-8 text-center text-amber-700">
        Play <Link href="/games/find-the-honey" className="underline">Find the Honey</Link>,{" "}
        <Link href="/games/trivia" className="underline">Trivia</Link>, and{" "}
        <Link href="/games/honey-combs" className="underline">Honey Combs</Link> to earn more and climb the board!
      </p>
    </div>
  );
}
