import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          preload={priority}
          className="object-cover transition-transform duration-200 group-hover:scale-105"
        />
        {!product.inStock && (
          <span className="absolute left-2 top-2 rounded bg-neutral-900/80 px-2 py-1 text-xs font-medium text-white">
            Out of stock
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-xs uppercase tracking-wide text-neutral-400">
          {product.brand}
        </p>
        <h3 className="text-sm font-medium text-neutral-900">{product.name}</h3>
        <p className="mt-auto text-sm font-semibold text-neutral-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
