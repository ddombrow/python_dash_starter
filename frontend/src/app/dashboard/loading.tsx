export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-48 rounded bg-gray-200" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 rounded-lg bg-gray-200" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3 h-64 rounded-lg bg-gray-200" />
        <div className="lg:col-span-2 h-64 rounded-lg bg-gray-200" />
      </div>
      <div className="h-96 rounded-lg bg-gray-200" />
    </div>
  );
}
