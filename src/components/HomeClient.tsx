"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import MovieRail from "@/components/MovieRail";
import { getAllMovies } from "@/lib/movies";
import type { Movie } from "@/lib/types";
import { Loader2 } from "lucide-react";

export default function HomeClient() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllMovies()
      .then(setMovies)
      .catch((e) => {
        console.error("Firestore fetch error:", e);
        setError("Could not load movies. Check your Firestore rules allow public reads on the 'movie' collection.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-gold" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center gap-3">
        <p className="text-paper font-semibold">Failed to load movies</p>
        <p className="text-paper-dim text-sm max-w-md">{error}</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl text-paper" style={{ fontFamily: "var(--font-display)" }}>
          NOTHING ON THE REEL YET
        </h1>
        <p className="mt-2 max-w-md text-paper-dim">
          Movies will show up here as soon as they&apos;re added to the catalog.
        </p>
      </div>
    );
  }

  const featured = [...movies].sort((a, b) => b.views - a.views).slice(0, 5);
  const recentlyAdded = [...movies]
    .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
    .slice(0, 12);
  const mostWatched = [...movies].sort((a, b) => b.views - a.views).slice(0, 12);

  // Group by VJ
  const vjMap = new Map<string, Movie[]>();
  for (const movie of movies) {
    const list = vjMap.get(movie.vj) ?? [];
    list.push(movie);
    vjMap.set(movie.vj, list);
  }

  // Group by genre
  const genreMap = new Map<string, Movie[]>();
  for (const movie of movies) {
    const list = genreMap.get(movie.genre) ?? [];
    list.push(movie);
    genreMap.set(movie.genre, list);
  }

  return (
    <div>
      <Hero movies={featured.length ? featured : movies.slice(0, 5)} />
      <MovieRail title="Recently added" movies={recentlyAdded} viewAllHref="/browse" />
      <MovieRail title="Most watched" movies={mostWatched} viewAllHref="/browse" />
      {[...vjMap.entries()].slice(0, 4).map(([vj, vjMovies]) => (
        <MovieRail
          key={vj}
          title={`Translated by ${vj}`}
          movies={vjMovies}
          viewAllHref={`/vj/${encodeURIComponent(vj)}`}
        />
      ))}
      {[...genreMap.entries()].slice(0, 6).map(([genre, genreMovies]) => (
        <MovieRail
          key={genre}
          title={genre}
          movies={genreMovies}
          viewAllHref={`/browse?genre=${encodeURIComponent(genre)}`}
        />
      ))}
    </div>
  );
}
