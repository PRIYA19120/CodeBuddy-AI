import Link from "next/link";

export default function Hero() {
  return (
    <section className="border-b border-neutral-800 bg-neutral-950 text-neutral-100">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-16 md:py-24">
        <span className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-300">
          AI Coding Practice
        </span>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
          Practice C, C++, Python, and JavaScript with CodeBuddy AI
        </h1>
        <p className="max-w-2xl text-base text-neutral-400 sm:text-lg">
          Track your progress, solve practice questions, and ask doubts step by step in one workspace.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/dashboard"
            className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 hover:bg-neutral-200"
          >
            Start Learning
          </Link>
          <Link
            href="/about"
            className="rounded-md border border-neutral-700 px-5 py-2.5 text-sm font-medium text-neutral-200 hover:border-neutral-500"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}