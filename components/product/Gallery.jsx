import Image from "next/image";

export function Gallery({ product }) {
  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl border bg-zinc-50">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="mt-4 flex gap-3">
        {[product.image, product.image, product.image].map((src, idx) => (
          <div
            key={idx}
            className="relative h-16 w-16 overflow-hidden rounded-xl border bg-white"
          >
            <Image src={src} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

