import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 space-y-6">
      <h1 className="font-serif text-7xl md:text-9xl font-normal text-theme-fg">
        404
      </h1>
      <h2 className="font-serif text-2xl md:text-3xl font-normal text-theme-fg">
        Page Not Found
      </h2>
      <p className="font-sans text-sm md:text-base text-theme-muted max-w-md leading-relaxed">
        The article or category you are looking for does not exist, or has been moved to a new location.
      </p>
      <Link
        href="/"
        className="font-sans text-sm uppercase tracking-widest font-semibold text-theme-fg underline underline-offset-4 decoration-1"
      >
        Back to Home Page
      </Link>
    </div>
  );
}
