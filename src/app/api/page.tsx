export default function ApiPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">API</h1>
      <p className="mb-6 text-amber-800">
        Benji the Bear offers API access for developers. Documentation and
        authentication details are available for approved partners.
      </p>
      <div className="card-warm">
        <p className="text-amber-800">
          In the full product, the API allows integration with messaging, gifts,
          and leaderboard data. This sample does not expose live API endpoints.
        </p>
      </div>
    </div>
  );
}
