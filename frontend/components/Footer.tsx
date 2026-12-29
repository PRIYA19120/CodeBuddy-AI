import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-neutral-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 CodeBuddy AI. All rights reserved.</p>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/dashboard" className="hover:text-white">
            Dashboard
          </Link>
          <Link href="/about" className="hover:text-white">
            About
          </Link>
          <span className="text-neutral-600">GitHub</span>
          <span className="text-neutral-600">LinkedIn</span>
        </div>
      </div>
    </footer>
  );
}