import { CategoryChips } from "@/components/shop/CategoryChips";
import { Filters } from "@/components/shop/Filters";
import { SortDropdown } from "@/components/shop/SortDropdown";
import { ProductCard } from "@/components/shop/ProductCard";
import { collections } from "@/data/collections";
import { products } from "@/data/products";

export default function CollectionListing() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold">Shop Collection</h1>
          <p className="mt-2 text-zinc-600">Browse Maison Éclat favorites.</p>
        </header>

        <div className="grid gap-8 md:grid-cols-[280px_1fr]">
          <aside className="space-y-4">
            <Filters />
            <SortDropdown />
            <CategoryChips categories={collections.map((c) => c.name)} />
          </aside>

          <section>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {products.slice(0, 8).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

