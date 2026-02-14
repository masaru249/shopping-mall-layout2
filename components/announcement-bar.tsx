"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-foreground px-4 py-2.5 text-center">
      <p className="text-xs tracking-[0.1em] text-background/90">
        Free shipping on orders over {"\u20A9"}100,000 &mdash;{" "}
        <span className="underline underline-offset-2">Shop Now</span>
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-background/50 transition-colors hover:text-background"
        aria-label="Close announcement"
      >
        <X size={14} />
      </button>
    </div>
  );
}
