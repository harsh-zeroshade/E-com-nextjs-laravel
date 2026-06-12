export function BrandStory() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="rounded-2xl border bg-zinc-50 p-6">
          <img src="/window.svg" alt="Brand" className="h-64 w-full rounded-xl object-cover" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Our story</h2>
          <p className="mt-3 text-zinc-600">
            Maison Éclat blends modern design with timeless fragrance craft.
          </p>
          <p className="mt-3 text-zinc-600">
            Every pour is made to elevate everyday rituals.
          </p>
        </div>
      </div>
    </section>
  );
}

