export function EditorialShowcase() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl rounded-3xl border bg-zinc-50 p-8">
        <h2 className="text-2xl font-semibold">Editorial picks</h2>
        <p className="mt-2 text-zinc-600">Design-forward fragrance for modern living.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {["/file.svg", "/globe.svg", "/next.svg"].map((src, i) => (
            <div key={i} className="rounded-2xl bg-white p-4">
              <img src={src} alt="Editorial" className="h-36 w-full rounded-xl object-cover" />
              <p className="mt-3 text-sm font-medium text-zinc-900">Collection {i + 1}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

