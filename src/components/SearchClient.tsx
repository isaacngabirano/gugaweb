"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";
import MovieCard from "./MovieCard";
import type { Movie } from "@/lib/types";

export default function SearchClient({ movies }: { movies: Movie[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get("q") ?? "";

  // Local draft lets the input feel instant while typing; falls back to the
  // URL's value whenever navigation changes it externally (back/forward).
  const [draft, setDraft] = useState<string | null>(null);
  const query = draft ?? urlQuery;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return movies.filter((m) =>
      [m.name, m.genre, m.vj, m.description]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [movies, query]);

  function handleChange(value: string) {
    setDraft(value);
    const params = new URLSearchParams(searchParams);
    if (value.trim()) {
      params.set("q", value.trim());
    } else {
      params.delete("q");
    }
    router.replace(`/search?${params.toString()}`);
  }

  return (
    <div>
      <div className="relative max-w-xl">
        <SearchIcon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-paper-dim"
        />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search by title, VJ, or genre..."
          className="w-full rounded-full bg-surface border border-surface-raised py-3 pl-11 pr-4 text-paper placeholder:text-paper-dim focus:border-gold focus:outline-none transition-colors"
        />
      </div>

      <div className="mt-8">
        {query.trim() === "" ? (
          <p className="text-paper-dim">Start typing to find a movie.</p>
        ) : results.length === 0 ? (
          <p className="text-paper-dim">
            No results for &ldquo;{query}&rdquo;. Try a different title, VJ, or
            genre.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
