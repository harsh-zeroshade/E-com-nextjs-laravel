import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group rounded-2xl border bg-white p-4 hover:bg-zinc-50"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="mt-3">
        <p className="text-sm font-medium text-zinc-900">{product.name}</p>
        <p className="mt-1 text-sm text-zinc-600">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

