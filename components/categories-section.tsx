import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Clothing",
    description: "Effortless pieces for everyday elegance",
    image: "/images/category-clothing.jpg",
    href: "#",
  },
  {
    title: "Bags",
    description: "Timeless leather goods crafted with care",
    image: "/images/category-bags.jpg",
    href: "#",
  },
  {
    title: "Accessories",
    description: "Finishing touches that define your style",
    image: "/images/category-accessories.jpg",
    href: "#",
  },
];

export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
      <div className="mb-12 text-center">
        <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Shop by Category
        </p>
        <h2 className="mt-3 font-serif text-3xl text-foreground md:text-4xl">
          Curated Collections
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.title}
            href={category.href}
            className="group relative block overflow-hidden"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/10 transition-colors group-hover:bg-foreground/20" />
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <h3 className="font-serif text-xl text-foreground md:text-2xl">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {category.description}
                </p>
              </div>
              <ArrowRight
                size={18}
                className="mb-1 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-foreground"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
