"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Menu, X, Play } from "lucide-react";

export default function NavBar() {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setMobileOpen(false);
    }
  }

  const links = [
    { href: "/browse", label: "Browse" },
    { href: "/vj", label: "VJs" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-surface bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          aria-label="GugaStream home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-ink">
            <Play size={16} fill="currentColor" />
          </span>
          <span
            className="font-display text-xl tracking-wide text-paper"
            style={{ fontFamily: "var(--font-display)" }}
          >
            GUGASTREAM
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 ml-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-paper-dim hover:text-paper transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <form
          onSubmit={handleSearch}
          className="hidden sm:flex items-center flex-1 max-w-md ml-auto"
        >
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-paper-dim"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, VJs, genres..."
              className="w-full rounded-full bg-surface border border-surface-raised py-2 pl-9 pr-4 text-sm text-paper placeholder:text-paper-dim focus:border-gold focus:outline-none transition-colors"
            />
          </div>
        </form>

        <button
          className="ml-auto sm:hidden flex items-center justify-center h-9 w-9 rounded-full text-paper"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="sm:hidden border-t border-surface px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-paper-dim"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, VJs, genres..."
              className="w-full rounded-full bg-surface border border-surface-raised py-2 pl-9 pr-4 text-sm text-paper placeholder:text-paper-dim focus:border-gold focus:outline-none"
            />
          </form>
          <nav className="flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-paper-dim hover:text-paper transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
