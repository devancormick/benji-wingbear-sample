export default function NewsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">News</h1>
      <p className="mb-8 text-amber-800">
        Stay up to date with Benji the Bear: new features, games, and community
        updates.
      </p>
      <div className="space-y-6">
        <article className="card-warm">
          <h2 className="mb-2 text-lg font-semibold text-amber-900">Welcome to the sample platform</h2>
          <p className="text-sm text-amber-600">Sample · Latest</p>
          <p className="mt-2 text-amber-800">
            This is a sample implementation that mirrors the structure and
            features of the Benji the Bear ecosystem for demonstration.
          </p>
        </article>
      </div>
    </div>
  );
}
