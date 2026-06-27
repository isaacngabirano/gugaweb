"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, Clock, Calendar, Tag, Eye, Loader2 } from "lucide-react";
import VideoPlayer from "@/components/VideoPlayer";
import MovieRail from "@/components/MovieRail";
import { getMovieById, getAllMovies } from "@/lib/movies";
import type { Movie } from "@/lib/types";

export default function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [related, setRelated] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [m, all] = await Promise.all([getMovieById(id), getAllMovies()]);
      setMovie(m);
      if (m) setRelated(all.filter((x) => x.id !== id && x.genre === m.genre).slice(0, 12));
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-gold" size={40} />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <p className="text-paper font-semibold">Movie not found.</p>
        <Link href="/browse" className="text-sm text-gold hover:underline">← Back to browse</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          {movie.videoURL ? (
            <VideoPlayer src={movie.videoURL} poster={movie.thumbnailHorizontal || movie.thumbnail} title={movie.name} />
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-lg bg-surface text-paper-dim">
              Video not available yet.
            </div>
          )}

          <div className="mt-6">
            <span className="inline-flex items-center rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
              Translated by {movie.vj}
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl tracking-wide text-paper"
              style={{ fontFamily: "var(--font-display)" }}>
              {movie.name.toUpperCase()}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-paper-dim">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {movie.year}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {movie.time} min</span>
              <span className="flex items-center gap-1.5"><Tag size={14} /> {movie.genre}</span>
              <span className="flex items-center gap-1.5"><Eye size={14} /> {movie.views.toLocaleString()} views</span>
            </div>
            <p className="mt-4 max-w-2xl text-paper leading-relaxed">{movie.description}</p>
            {movie.versions.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {movie.versions.map((v) => (
                  <span key={v} className="rounded-full border border-surface-raised px-3 py-1 text-xs text-paper-dim">{v}</span>
                ))}
              </div>
            )}
            {movie.downloadURL && (
              <a href={movie.downloadURL} download
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-semibold text-paper hover:bg-signal-dim transition-colors">
                <Download size={18} /> Download movie
              </a>
            )}
          </div>
        </div>

        <aside>
          <div className="overflow-hidden rounded-lg bg-surface">
            <div className="relative aspect-[2/3] w-full">
              {movie.thumbnail && (
                <Image src={movie.thumbnail} alt={movie.name} fill
                  sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
              )}
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-10 -mx-4 sm:-mx-6">
          <MovieRail title={`More ${movie.genre}`} movies={related} />
        </div>
      )}

      <div className="mt-4">
        <Link href="/browse" className="text-sm text-paper-dim hover:text-gold transition-colors">← Back to browse</Link>
      </div>
    </div>
  );
}
