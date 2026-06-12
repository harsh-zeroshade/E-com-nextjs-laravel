import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export function ProductSummary({ product }) {
  const { addItem } = useCart();

  return (
    <div className="rounded-3xl border bg-white p-6">
      <h1 className="text-2xl font-semibold">{product.name}</h1>
      <p className="mt-2 text-zinc-600">{product.description}</p>

      <div className="mt-5 text-xl font-semibold">{formatPrice(product.price)}</div>

      <div className="mt-4 flex flex-wrap gap-2">
        {product.tags?.map((t) => (
          <span key={t} className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700">
            {t}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={() => addItem({ slug: product.slug, name: product.name, price: product.price, image: product.image })}
        className="mt-6 w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800"
      >
        Add to cart
      </button>
    </div>
  );
}

