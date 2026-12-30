"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0c] px-6 py-10 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex items-center justify-between border-b border-amber-500/20 pb-4">
          <div>
            <h1 className="text-xl font-bold text-amber-400">CodeBuddy AI</h1>
            <p className="text-xs text-zinc-400">Learn · Code · Grow</p>
          </div>
          <div className="flex gap-3 text-sm">
            <Link href="/login" className="rounded-lg border border-zinc-700 px-3 py-1.5 hover:border-amber-400">
              Login
            </Link>
            <Link href="/signup" className="rounded-lg bg-amber-500 px-3 py-1.5 font-semibold text-zinc-950">
              Sign Up
            </Link>
          </div>
        </header>

        <section className="rounded-2xl border border-amber-500/20 bg-[#141417] p-6">
          <h2 className="text-2xl font-bold text-white">Student Dashboard</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Week 2 frontend skeleton. Courses, practice, and AI tutor modules are planned next.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-[#141417] p-4">
            <p className="text-xs text-zinc-400">Streak</p>
            <p className="mt-1 text-2xl font-bold text-amber-400">0 Days</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-[#141417] p-4">
            <p className="text-xs text-zinc-400">Solved</p>
            <p className="mt-1 text-2xl font-bold text-white">0</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-[#141417] p-4">
            <p className="text-xs text-zinc-400">Status</p>
            <p className="mt-1 text-sm font-semibold text-amber-300">Skeleton Ready</p>
          </div>
        </section>
      </div>
    </main>
  );
}