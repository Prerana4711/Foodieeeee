// Placeholder cards while restaurants load.
const Shimmer = () => (
  <div className="max-w-6xl mx-auto px-4 py-6" aria-busy="true" aria-label="Loading restaurants">
    <div className="h-8 w-72 bg-gray-200 rounded mb-6 animate-pulse" />
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="rounded-2xl bg-white shadow-md overflow-hidden animate-pulse">
          <div className="h-40 bg-gray-200" />
          <div className="p-4 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
            <div className="h-3 bg-gray-200 rounded w-2/3" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Shimmer;
