import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { Gallery } from "@/components/product/Gallery";
import { ProductSummary } from "@/components/product/ProductSummary";
import { ProductTabs } from "@/components/product/ProductTabs";
import { TrustBadges } from "@/components/product/TrustBadges";

export default function ProductPDP({ params }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) return notFound();

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Gallery product={product} />
          <div>
            <ProductSummary product={product} />
            <div className="mt-6">
              <TrustBadges />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <ProductTabs product={product} />
        </div>
      </div>
    </div>
  );
}

