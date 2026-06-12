export function Hero() {
  return (
    <section className="px-4 pb-10 pt-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Elevated scents, everyday elegance.
          </h1>
          <p className="mt-4 text-zinc-600">
            Discover candles, diffusers, and essentials crafted to transform your space.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="/collection"
              className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Shop now
            </a>
            <a
              href="/"
              className="rounded-full border border-zinc-200 bg-white px-5 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Explore
            </a>
          </div>
        </div>
        <div className="rounded-2xl border bg-zinc-50 p-6">
          <img
            src="/file.svg"
            alt="Maison Éclat"
            className="h-64 w-full rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}

