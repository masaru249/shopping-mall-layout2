import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden lg:aspect-[3/4]">
          <Image
            src="/images/promo.jpg"
            alt="Lifestyle editorial"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start lg:px-8">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
            The Edit
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-foreground md:text-4xl lg:text-5xl text-balance">
            Live Beautifully,
            <br />
            Dress Intentionally
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            Our philosophy is simple: every piece in your wardrobe
            should bring you joy. We curate collections that blend
            quality craftsmanship with timeless design, so you can
            build a wardrobe that lasts.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#"
              className="group inline-flex items-center gap-2 bg-foreground px-8 py-3.5 text-xs tracking-[0.2em] text-background transition-opacity hover:opacity-90"
            >
              SHOP THE EDIT
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-2 border border-border px-8 py-3.5 text-xs tracking-[0.2em] text-foreground transition-colors hover:bg-muted"
            >
              OUR STORY
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
