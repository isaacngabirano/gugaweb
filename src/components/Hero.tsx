"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, Info } from "lucide-react";
import type { Movie } from "@/lib/types";

export default function Hero({ movies }: { movies: Movie[] }) {
  const [index, setIndex] = useState(0);
  const featured = movies[index];

  useEffect(() => {
    if (movies.length < 2) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % movies.length);
    }, 7000);
    return () => clearInterval(t);
  }, [movies.length]);

  if (!featured) return null;

  return (
    <section className="grain relative h-[70vh] min-h-[420px] w-full overflow-hidden">
      <Image
        key={featured.id}
        src={featured.thumbnailHorizontal || featured.thumbnail}
        alt={featured.name}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/10 to-transparent" />

      <div className="relative z-10 flex h-full max-w-7xl mx-auto flex-col justify-end px-4 sm:px-6 pb-10 sm:pb-14">
        <span className="mb-3 inline-flex items-center gap-2 self-start rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
          Translated by {featured.vj}
        </span>
        <h1
          className="max-w-2xl text-4xl sm:text-6xl leading-[0.95] tracking-wide text-paper"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {featured.name.toUpperCase()}
        </h1>
        <p className="mt-4 max-w-xl text-sm sm:text-base text-paper-dim line-clamp-2 sm:line-clamp-3">
          {featured.description}
        </p>
        <div className="mt-3 flex items-center gap-3 text-xs sm:text-sm text-paper-dim">
          <span>{featured.year}</span>
          <span aria-hidden="true">·</span>
          <span>{featured.time} min</span>
          <span aria-hidden="true">·</span>
          <span>{featured.genre}</span>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/movie/${featured.id}`}
            className="flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-semibold text-paper hover:bg-signal-dim transition-colors"
          >
            <Play size={18} fill="currentColor" />
            Watch now
          </Link>
          <Link
            href={`/movie/${featured.id}`}
            className="flex items-center gap-2 rounded-full bg-surface/80 px-6 py-3 text-sm font-semibold text-paper hover:bg-surface-raised transition-colors"
          >
            <Info size={18} />
            Details
          </Link>
        </div>
      </div>

      {movies.length > 1 && (
        <div className="absolute bottom-4 right-4 sm:right-6 z-10 flex gap-1.5">
          {movies.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setIndex(i)}
              aria-label={`Show featured movie ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-gold" : "w-1.5 bg-paper/40"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
