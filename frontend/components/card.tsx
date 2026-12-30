type CardProps = {
  title: string;
  category: string;
  level: string;
  progress: number;
  icon: string;
  gradient: string;
  description: string;
};

export default function Card({
  title,
  category,
  level,
  progress,
  icon,
  gradient,
  description
}: CardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-blue-400/20 bg-[#1E3050] shadow-lg transition hover:-translate-y-1 hover:border-sky-400/60">

      <div className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${gradient}`}>

        <span className="text-5xl font-black text-white">
          {icon}
        </span>

        <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-3 py-1 text-xs text-white">
          {category}
        </span>
      </div>

      <div className="p-5">
        <div className="mb-3 flex justify-between text-xs text-sky-300">
          <span>{level}</span>
          <span>Self-paced</span>
        </div>

        <h3 className="text-lg font-bold text-white">
          {title}
        </h3>

        <p className="mt-2 min-h-10 text-sm text-slate-300">
          {description}
        </p>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-blue-200">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-blue-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button className="mt-5 w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3 text-sm font-medium text-white hover:from-blue-500 hover:to-sky-500">
          {progress > 0
            ? "Continue Learning"
            : "Start Learning"}
        </button>
      </div>
    </article>
  );
}