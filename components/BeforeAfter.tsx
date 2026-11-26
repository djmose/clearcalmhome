"use client";

import Image from "next/image";
import { useState } from "react";

type Img = { src: string; alt: string };

// Drag-to-compare slider. Both photos should be the same room from the same spot.
export default function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
  toneBefore = false,
}: {
  before: Img;
  after: Img;
  beforeLabel: string;
  afterLabel: string;
  /** Demo only: darkens and dulls the "before" photo. Turn off once real photos are in. */
  toneBefore?: boolean;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[4/5] w-full select-none overflow-hidden bg-cream sm:aspect-[16/10]">
      <Image src={after.src} alt={after.alt} fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-cover"
          style={toneBefore ? { filter: "saturate(0.45) brightness(0.72) contrast(1.08) sepia(0.12)" } : undefined}
        />
      </div>

      <span className="label-caps absolute left-4 top-4 bg-white/90 px-3 py-1.5 text-ink sm:left-6 sm:top-6">{beforeLabel}</span>
      <span className="label-caps absolute right-4 top-4 bg-white/90 px-3 py-1.5 text-ink sm:right-6 sm:top-6">{afterLabel}</span>

      {/* Handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden>
        <div className="absolute inset-y-0 -left-px w-px bg-white/90" />
        <div className="absolute top-1/2 left-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/90 bg-white/20 backdrop-blur-sm">
          <span className="text-[0.7rem] tracking-[0.2em] text-white">‹ ›</span>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Drag to compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
