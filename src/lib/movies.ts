import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  orderBy,
  limit as fsLimit,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Movie } from "./types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toMovie(id: string, data: Record<string, any>): Movie {
  const createdAt =
    data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : undefined;

  return {
    id,
    name: data.name ?? "Untitled",
    description: data.description ?? "",
    genre: data.genre ?? "Uncategorized",
    thumbnail: data.thumbnail ?? "",
    thumbnailHorizontal: data.thumbnailHorizontal ?? data.thumbnail ?? "",
    time: typeof data.time === "number" ? data.time : 0,
    versions: Array.isArray(data.versions) ? data.versions : [],
    videoURL: data.videoURL ?? "",
    downloadURL: data.downloadURL ?? undefined,
    views: typeof data.views === "number" ? data.views : 0,
    vj: data.vj ?? "Unknown VJ",
    year: typeof data.year === "number" ? data.year : 0,
    createdAt,
  };
}

export async function getAllMovies(): Promise<Movie[]> {
  const moviesRef = collection(db, "movies");

  // Try ordered query first; fall back to unordered if index doesn't exist yet
  try {
    const q = query(moviesRef, orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => toMovie(d.id, d.data()));
  } catch {
    // Index not built yet or rules issue — fetch without ordering
    const snap = await getDocs(moviesRef);
    return snap.docs.map((d) => toMovie(d.id, d.data()));
  }
}

export async function getMovieById(id: string): Promise<Movie | null> {
  const ref = doc(db, "movies", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return toMovie(snap.id, snap.data());
}

export async function getFeaturedMovies(count = 5): Promise<Movie[]> {
  const moviesRef = collection(db, "movies");

  try {
    const q = query(moviesRef, orderBy("views", "desc"), fsLimit(count));
    const snap = await getDocs(q);
    return snap.docs.map((d) => toMovie(d.id, d.data()));
  } catch {
    // Fall back to first N docs without ordering
    const q = query(moviesRef, fsLimit(count));
    const snap = await getDocs(q);
    return snap.docs.map((d) => toMovie(d.id, d.data()));
  }
}