export default function LoadingPage() {
  return (
    <section className="fixed inset-0 flex items-center justify-center bg-background">
      <div className="w-full max-w-6xl px-6 animate-pulse">
        {/* Header */}
        <div className="mb-10 space-y-4">
          <div className="h-6 w-1/3 rounded bg-gray-200" />
          <div className="h-4 w-1/2 rounded bg-gray-200/70" />
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Left block */}
          <div className="col-span-2 space-y-4 rounded-xl border p-6">
            <div className="h-5 w-1/4 rounded bg-gray-200" />
            <div className="h-4 w-full rounded bg-gray-200/70" />
            <div className="h-4 w-5/6 rounded bg-gray-200/70" />
            <div className="h-4 w-2/3 rounded bg-gray-200/70" />
            <div className="mt-6 h-40 w-full rounded-lg bg-gray-200" />
          </div>

          {/* Right sidebar */}
          <div className="space-y-4 rounded-xl border p-6">
            <div className="h-5 w-1/2 rounded bg-gray-200" />
            <div className="h-20 w-full rounded-lg bg-gray-200" />
            <div className="h-4 w-full rounded bg-gray-200/70" />
            <div className="h-4 w-3/4 rounded bg-gray-200/70" />
          </div>
        </div>

        {/* Footer blocks */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="h-24 rounded-xl bg-gray-200" />
          <div className="h-24 rounded-xl bg-gray-200" />
          <div className="h-24 rounded-xl bg-gray-200" />
        </div>
      </div>
    </section>
  )
}
