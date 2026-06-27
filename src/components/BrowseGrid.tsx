"use client";

import { useState, useMemo } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "@/lib/types";

export default function BrowseGrid({
  movies,
  initialGenre,
}: {
  movies: Movie[];
  initialGenre?: string;
}) {
  const genres = useMemo(() => {
    const set = new Set(movies.map((m) => m.genre));
    return ["All", ...Array.from(set).sort()];
  }, [movies]);

  const [activeGenre, setActiveGenre] = useState(initialGenre ?? "All");

  const filtered = useMemo(() => {
    if (activeGenre === "All") return movies;
    return movies.filter((m) => m.genre === activeGenre);
  }, [movies, activeGenre]);

  return (
    <div>
      <div className="rail flex gap-2 overflow-x-auto pb-2">
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGenre(g)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeGenre === g
                ? "bg-gold text-ink"
                : "bg-surface text-paper-dim border border-surface-raised hover:text-paper"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-paper-dim">
          No movies in this genre yet.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
