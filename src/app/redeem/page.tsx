"use client";

export default function RedeemPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Redeem a code</h1>
      <form className="card-warm space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-amber-800">Code</label>
          <input
            id="code"
            type="text"
            placeholder="Enter your Honey Drop or gift code"
            className="mt-1 w-full rounded-lg border border-amber-300 px-3 py-2"
          />
        </div>
        <button type="submit" className="btn-honey w-full">Redeem Now</button>
      </form>
    </div>
  );
}
