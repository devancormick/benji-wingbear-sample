"use client";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">Login / Sign up</h1>
      <form className="card-warm space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-amber-800">Email</label>
          <input
            id="email"
            type="email"
            className="mt-1 w-full rounded-lg border border-amber-300 px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-amber-800">Password</label>
          <input
            id="password"
            type="password"
            className="mt-1 w-full rounded-lg border border-amber-300 px-3 py-2"
          />
        </div>
        <button type="submit" className="btn-honey w-full">Log in</button>
        <p className="text-center text-sm text-amber-600">
          <a href="#" className="hover:underline">Forgot password?</a>
        </p>
      </form>
    </div>
  );
}
