"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllMovies } from "@/lib/movies";
import type { Movie } from "@/lib/types";
import { Loader2 } from "lucide-react";

export default function VJIndexPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllMovies().then(setMovies).finally(() => setLoading(false));
  }, []);

  const vjMap = new Map<string, { count: number; thumbnail: string }>();
  for (const m of movies) {
    const existing = vjMap.get(m.vj);
    if (existing) existing.count += 1;
    else vjMap.set(m.vj, { count: 1, thumbnail: m.thumbnail });
  }
  const vjs = [...vjMap.entries()].sort((a, b) => b[1].count - a[1].count);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl tracking-wide text-paper mb-2"
        style={{ fontFamily: "var(--font-display)" }}>
        VJs
      </h1>
      <p className="text-paper-dim mb-6">
        Every movie on GugaStream is translated live by a VJ. Browse by your favourite voice.
      </p>
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-gold" size={40} />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {vjs.map(([vj, info]) => (
            <Link key={vj} href={`/vj/${encodeURIComponent(vj)}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-surface ring-1 ring-surface-raised transition-all hover:ring-gold">
              {info.thumbnail && (
                <Image src={info.thumbnail} alt={vj} fill
                  sizes="(max-width: 640px) 45vw, 22vw"
                  className="object-cover opacity-50 transition-opacity group-hover:opacity-70" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
                <span className="text-lg font-bold text-paper group-hover:text-gold transition-colors">{vj}</span>
                <span className="text-xs text-paper-dim mt-1">{info.count} {info.count === 1 ? "movie" : "movies"}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
