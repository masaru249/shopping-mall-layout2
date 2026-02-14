import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[85vh] min-h-[600px]">
        <Image
          src="/images/hero.jpg"
          alt="Curated fashion for the modern woman"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className="mb-4 text-xs tracking-[0.3em] uppercase text-background/80 md:text-sm">
            Spring / Summer 2026
          </p>
          <h1 className="font-serif text-4xl leading-tight text-background md:text-6xl lg:text-7xl text-balance">
            Timeless Elegance,
            <br />
            Modern Sensibility
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-background/80 md:text-base">
            Discover our carefully curated collection of pieces
            designed for the woman who values both style and substance.
          </p>
          <Link
            href="#"
            className="mt-10 group inline-flex items-center gap-2 border border-background/60 bg-background/10 backdrop-blur-sm px-8 py-3.5 text-xs tracking-[0.2em] text-background transition-all hover:bg-background hover:text-foreground"
          >
            EXPLORE COLLECTION
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
