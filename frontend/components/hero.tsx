export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-blue-400/30 bg-gradient-to-r from-[#1E40AF] via-[#1E3A6D] to-[#142B50] p-6 shadow-xl md:p-9">

      <span className="rounded-full border border-sky-300/40 bg-blue-500/25 px-4 py-1 text-xs text-sky-100">
        ✦ AI-Powered Learning
      </span>

      <h1 className="mt-5 text-3xl font-bold leading-tight text-white md:text-5xl">
        Learn Coding.
        <br />

        <span className="bg-gradient-to-r from-sky-200 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
          Solve Problems.
        </span>

        <br />
        Grow with AI.
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100 md:text-base">
        Master C, C++, Python and JavaScript with structured
        lessons, practice questions and your personal AI tutor.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="#courses"
          className="rounded-xl bg-gradient-to-r from-blue-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white"
        >
          Explore Courses →
        </a>

        <a
          href="/ai-tutor"
          className="rounded-xl border border-sky-300/50 bg-blue-400/15 px-6 py-3 text-sm font-semibold text-sky-100"
        >
          ✦ Meet AI Tutor
        </a>
      </div>
    </section>
  );
}