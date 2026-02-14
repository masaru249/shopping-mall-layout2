"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="bg-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs tracking-[0.3em] text-background/50 uppercase">
            Stay Connected
          </p>
          <h2 className="mt-4 font-serif text-3xl text-background md:text-4xl">
            Join Our Community
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-background/60">
            Subscribe to receive exclusive access to new arrivals,
            special offers, and curated style guides delivered to your inbox.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEmail("");
            }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 border border-background/20 bg-transparent px-5 py-3.5 text-sm text-background placeholder:text-background/40 focus:border-background/50 focus:outline-none"
            />
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 bg-background px-8 py-3.5 text-xs tracking-[0.2em] text-foreground transition-opacity hover:opacity-90"
            >
              SUBSCRIBE
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>
          <p className="mt-4 text-xs text-background/30">
            By subscribing you agree to our Privacy Policy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
