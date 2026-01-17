import Link from "next/link";

export default function HoneyGadgetPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Honey Gadget</h1>
      <p className="mb-8 text-amber-800">
        The Honey Gadget is a Kickstarter-ready hardware concept that connects
        to Benji. Wi-Fi notifications, NFC tap-to-open profile, rescue/date
        cues, mini-games, and optional offline behavior.
      </p>
      <div className="card-warm mb-8">
        <h2 className="mb-4 text-xl font-semibold text-amber-900">Features</h2>
        <ul className="list-inside list-disc space-y-2 text-amber-800">
          <li>Receive and play compliments from Benji</li>
          <li>NFC tap to open your profile</li>
          <li>Rescue call and date cues</li>
          <li>Mini-games and alerts for classes/news/events</li>
          <li>Draft BOM/COGS and supplier options for rapid prototyping</li>
        </ul>
      </div>
      <div className="text-center">
        <Link href="/shop" className="btn-honey">
          Learn more & pre-order (sample)
        </Link>
      </div>
    </div>
  );
}
