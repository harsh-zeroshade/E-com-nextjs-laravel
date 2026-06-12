import Link from "next/link";
import { products } from "@/data/products";

export function ProductRail() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">New & Noteworthy</h2>
            <p className="mt-2 text-sm text-zinc-600">A quick look at what’s trending.</p>
          </div>
          <Link href="/collection" className="text-sm font-medium text-zinc-900 hover:underline">
            View all
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/product/${p.slug}`}
              className="group rounded-2xl border bg-white p-4 hover:bg-zinc-50"
            >
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full rounded-xl object-cover"
              />
              <div className="mt-3">
                <p className="text-sm font-medium text-zinc-900">{p.name}</p>
                <p className="mt-1 text-sm text-zinc-600">${p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

