"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Cashmere V-Neck Sweater",
    price: "189,000",
    image: "/images/product-1.jpg",
    tag: "NEW",
  },
  {
    id: 2,
    name: "Minimal Leather Tote",
    price: "298,000",
    image: "/images/product-2.jpg",
    tag: null,
  },
  {
    id: 3,
    name: "Suede Point Heels",
    price: "245,000",
    image: "/images/product-3.jpg",
    tag: "BEST",
  },
  {
    id: 4,
    name: "Gold Layer Necklace Set",
    price: "128,000",
    image: "/images/product-4.jpg",
    tag: null,
  },
];

function ProductCard({
  product,
}: {
  product: (typeof products)[0];
}) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group">
      <Link href="#" className="relative block overflow-hidden">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.tag && (
            <span className="absolute left-3 top-3 bg-foreground px-2.5 py-1 text-[10px] tracking-[0.15em] text-background">
              {product.tag}
            </span>
          )}
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm text-foreground transition-colors group-hover:text-foreground/70">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {"\u20A9"}{product.price}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLiked(!liked)}
          className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-foreground"
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            size={18}
            className={liked ? "fill-foreground text-foreground" : ""}
          />
        </button>
      </div>
    </div>
  );
}

export function FeaturedProducts() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Handpicked for You
            </p>
            <h2 className="mt-3 font-serif text-3xl text-foreground md:text-4xl">
              Featured Items
            </h2>
          </div>
          <Link
            href="#"
            className="text-xs tracking-[0.15em] text-foreground/70 underline underline-offset-4 transition-colors hover:text-foreground"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
