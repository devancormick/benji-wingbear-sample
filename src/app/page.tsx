import Link from "next/link";
import { HoneyWallet } from "@/components/HoneyWallet";
import { FAQ } from "@/components/FAQ";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-amber-100 to-amber-50 py-16 text-center md:py-24">
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-amber-600">
          Your New
        </p>
        <h1 className="mb-4 text-4xl font-bold text-amber-900 md:text-5xl">
          WingBEAR
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-amber-800">
          Meet your new wingbear, your new middlebear, your new right hand bear,
          and your new favorite bear! Benji relays messages, gifts, compliments,
          and more!
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/shop" className="btn-honey">
            Meet Benji
          </Link>
          <Link
            href="/wallet"
            className="rounded-full border-2 border-amber-500 px-6 py-2.5 font-medium text-amber-700 hover:bg-amber-50"
          >
            Add Honey Drops
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="card-warm text-center">
            <div className="mb-4 text-6xl">🐻</div>
            <h2 className="mb-2 text-xl font-semibold text-amber-900">
              Benji Gifts
            </h2>
            <p className="text-amber-800">
              Send gifts with Benji! Physical and digital—flowers, postcards,
              chocolates, plushies, and more.
            </p>
            <Link href="/shop" className="mt-4 inline-block text-amber-600 hover:underline">
              Send gifts →
            </Link>
          </div>
          <div className="card-warm text-center">
            <div className="mb-4 text-6xl">🍯</div>
            <h2 className="mb-2 text-xl font-semibold text-amber-900">
              Honey Drop Wallet
            </h2>
            <p className="text-amber-800">
              Fill your Honey Jar with drops to feed and trade with Benji. Use
              them for messages, gifts, and games!
            </p>
            <Link href="/wallet" className="mt-4 inline-block text-amber-600 hover:underline">
              Add Honey →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-amber-200/60 bg-amber-50/50 py-12">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="mb-6 text-2xl font-bold text-amber-900">
            How does it work?
          </h2>
          <div className="mx-auto max-w-md">
            <div className="h-1 w-full rounded-full bg-amber-300" />
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-amber-800">
            Get to know all of the benefits of Benji. Add Honey Drops, send
            messages or physical gifts, play games to earn more drops, and
            climb the leaderboard for prizes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <HoneyWallet />
      </section>

      <section className="border-t border-amber-200/60 bg-amber-50/50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-amber-900 text-center">
            Leaderboard and Games
          </h2>
          <p className="mx-auto max-w-2xl text-center text-amber-800">
            Play Find the Honey, Trivia, and Honey Combs. Win Honey Drops for
            real-world prizes. Get on the daily and weekly leaderboards!
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/games/find-the-honey" className="card-warm hover:shadow-md transition block w-48 text-center">
              <span className="text-4xl">🍯</span>
              <p className="mt-2 font-medium">Find the Honey</p>
            </Link>
            <Link href="/games/trivia" className="card-warm hover:shadow-md transition block w-48 text-center">
              <span className="text-4xl">❓</span>
              <p className="mt-2 font-medium">Trivia</p>
            </Link>
            <Link href="/games/honey-combs" className="card-warm hover:shadow-md transition block w-48 text-center">
              <span className="text-4xl">🔶</span>
              <p className="mt-2 font-medium">Honey Combs</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold text-amber-900 text-center">
          Frequently Asked Questions
        </h2>
        <FAQ />
      </section>

      <section className="border-t border-amber-200/60 bg-amber-100/50 py-8 text-center">
        <p className="text-amber-800">Received a code?</p>
        <Link href="/redeem" className="btn-honey mt-2 inline-block">
          Redeem Now
        </Link>
      </section>
    </div>
  );
}
