"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import BrowseGrid from "@/components/BrowseGrid";
import { getAllMovies } from "@/lib/movies";
import type { Movie } from "@/lib/types";
import { Loader2 } from "lucide-react";

function BrowseContent() {
  const searchParams = useSearchParams();
  const genre = searchParams.get("genre") ?? undefined;
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllMovies().then(setMovies).finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl tracking-wide text-paper mb-6"
        style={{ fontFamily: "var(--font-display)" }}>
        BROWSE
      </h1>
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-gold" size={40} />
        </div>
      ) : (
        <BrowseGrid movies={movies} initialGenre={genre} />
      )}
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><Loader2 className="animate-spin text-gold" size={40} /></div>}>
      <BrowseContent />
    </Suspense>
  );
}
