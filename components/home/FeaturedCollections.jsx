import { collections } from "@/data/collections";

export function FeaturedCollections() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-semibold">Featured Collections</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {collections.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl border bg-white p-4 text-sm text-zinc-700"
            >
              {c.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

