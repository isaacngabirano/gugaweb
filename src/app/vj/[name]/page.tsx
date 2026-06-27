"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import MovieCard from "@/components/MovieCard";
import { getAllMovies } from "@/lib/movies";
import type { Movie } from "@/lib/types";
import { Loader2 } from "lucide-react";

export default function VJDetailPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = use(params);
  const vjName = decodeURIComponent(name);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllMovies()
      .then((all) => setMovies(all.filter((m) => m.vj === vjName)))
      .finally(() => setLoading(false));
  }, [vjName]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <span className="inline-flex items-center rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink mb-3">VJ</span>
      <h1 className="text-3xl sm:text-4xl tracking-wide text-paper mb-2"
        style={{ fontFamily: "var(--font-display)" }}>
        {vjName.toUpperCase()}
      </h1>
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-gold" size={40} />
        </div>
      ) : (
        <>
          <p className="text-paper-dim mb-6">{movies.length} {movies.length === 1 ? "movie" : "movies"} translated</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        </>
      )}
    </div>
  );
}
