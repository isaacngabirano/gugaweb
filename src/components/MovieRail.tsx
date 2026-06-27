"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import MovieCard from "./MovieCard";
import type { Movie } from "@/lib/types";

export default function MovieRail({
  title,
  movies,
  viewAllHref,
}: {
  title: string;
  movies: Movie[];
  viewAllHref?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  function checkScroll() {
    const el = railRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }

  useEffect(() => {
    checkScroll();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      ro.disconnect();
    };
  }, [movies]);

  function scroll(dir: "left" | "right") {
    const el = railRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  }

  if (movies.length === 0) return null;

  return (
    <section className="py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between mb-3">
        <h2 className="text-lg sm:text-xl font-bold text-paper">{title}</h2>
        <div className="flex items-center gap-2">
          {/* Arrow buttons — only show on non-touch devices */}
          <div className="hidden sm:flex gap-1">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface border border-surface-raised text-paper disabled:opacity-30 hover:border-gold hover:text-gold transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface border border-surface-raised text-paper disabled:opacity-30 hover:border-gold hover:text-gold transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="flex items-center gap-1 text-sm text-paper-dim hover:text-gold transition-colors"
            >
              View all
              <ChevronRight size={16} />
            </Link>
          )}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Left fade mask */}
        {canScrollLeft && (
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-ink to-transparent sm:w-16" />
        )}
        {/* Right fade mask */}
        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-ink to-transparent sm:w-16" />
        )}

        <div
          ref={railRef}
          className="flex gap-3 overflow-x-auto px-4 sm:px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="w-[42vw] sm:w-[180px] shrink-0"
              style={{ scrollSnapAlign: "start" }}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}