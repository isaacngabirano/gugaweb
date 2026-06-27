import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import type { Movie } from "@/lib/types";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group block w-full shrink-0 focus-visible:outline-none"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-surface ring-1 ring-surface-raised transition-all duration-300 group-hover:ring-gold group-focus-visible:ring-2 group-focus-visible:ring-gold">
        {movie.thumbnail ? (
          <Image
            src={movie.thumbnail}
            alt={movie.name}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 16vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-paper-dim text-sm">
            No image
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />
        <span className="absolute left-2 top-2 rounded-full bg-gold px-2.5 py-1 text-[11px] font-semibold text-ink">
          {movie.vj}
        </span>
      </div>
      <div className="mt-2 px-0.5">
        <h3 className="truncate text-sm font-semibold text-paper group-hover:text-gold transition-colors">
          {movie.name}
        </h3>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-paper-dim">
          <span>{movie.year}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {movie.time} min
          </span>
        </div>
      </div>
    </Link>
  );
}
