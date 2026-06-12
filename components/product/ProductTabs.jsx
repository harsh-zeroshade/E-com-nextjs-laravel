export function ProductTabs({ product }) {
  return (
    <div className="rounded-3xl border bg-white p-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold">Details</h2>
          <p className="mt-2 text-zinc-600">
            {product.description} Crafted with care for a beautiful scent experience.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Shipping</h2>
          <p className="mt-2 text-zinc-600">Ships in 1–2 business days.</p>
        </div>
      </div>
    </div>
  );
}

