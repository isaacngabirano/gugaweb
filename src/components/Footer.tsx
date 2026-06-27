import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-surface mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span
            className="font-display text-lg tracking-wide text-paper"
            style={{ fontFamily: "var(--font-display)" }}
          >
            GUGASTREAM
          </span>
          <p className="text-sm text-paper-dim mt-1">
            Uganda&apos;s VJ-translated movies, streamed and downloaded free.
          </p>
        </div>
        <nav className="flex gap-6 text-sm text-paper-dim">
          <Link href="/browse" className="hover:text-paper transition-colors">
            Browse
          </Link>
          <Link href="/vj" className="hover:text-paper transition-colors">
            VJs
          </Link>
          <Link href="/search" className="hover:text-paper transition-colors">
            Search
          </Link>
        </nav>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-8 text-xs text-paper-dim/70">
        © {new Date().getFullYear()} GugaStream. All rights reserved.
      </div>
    </footer>
  );
}
