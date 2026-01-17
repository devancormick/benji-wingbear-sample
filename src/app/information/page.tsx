import { FAQ } from "@/components/FAQ";

export default function InformationPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Help & Information</h1>
      <p className="mb-8 text-amber-800">
        Find answers to common questions and get in touch with support.
      </p>
      <section id="faq" className="scroll-mt-8">
        <h2 className="mb-4 text-xl font-semibold text-amber-900">FAQ</h2>
        <FAQ />
      </section>
      <section className="mt-12 card-warm">
        <h2 className="mb-2 text-lg font-semibold text-amber-900">Contact support</h2>
        <p className="text-amber-800">
          Email: support@example.com · Use the contact form or create a support
          ticket from your account.
        </p>
      </section>
    </div>
  );
}
