import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 bg-[var(--gray-100)]">
      <h1 className="text-2xl font-semibold text-[var(--navy-900)]">
        Page not found
      </h1>
      <p className="text-[var(--gray-600)]">
        The page you’re looking for doesn’t exist or the dev server may have
        started on a different port.
      </p>
      <Link
        href="/"
        className="px-4 py-2 rounded-md bg-[var(--primary-blue)] text-white hover:opacity-90"
      >
        Go to home
      </Link>
      <p className="text-sm text-[var(--gray-400)] mt-4">
        If you see 404 on the home page, stop other dev servers and run:{" "}
        <code className="bg-white px-2 py-1 rounded">rm -rf .next && npm run dev</code>
      </p>
    </div>
  );
}
