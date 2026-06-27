import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1
        className="text-5xl text-paper"
        style={{ fontFamily: "var(--font-display)" }}
      >
        404
      </h1>
      <p className="mt-2 text-paper-dim max-w-sm">
        This reel doesn&apos;t exist. The movie may have been removed or the
        link is broken.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink hover:bg-gold-dim transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
