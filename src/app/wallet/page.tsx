import { HoneyWallet } from "@/components/HoneyWallet";
import Link from "next/link";

export default function WalletPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Honey Drop Wallet</h1>
      <HoneyWallet />
      <div className="mt-8 card-warm">
        <h2 className="mb-2 text-lg font-semibold text-amber-900">Spend your drops</h2>
        <p className="mb-4 text-amber-800">
          Use Honey Drops to send messages, buy physical gifts, or enter games.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/shop" className="btn-honey text-sm">
            Shop / Send gift
          </Link>
          <Link href="/games/find-the-honey" className="rounded-full border-2 border-amber-500 px-4 py-2 text-sm font-medium text-amber-700 hover:bg-amber-50">
            Play games
          </Link>
        </div>
      </div>
    </div>
  );
}
