const links = [
  { icon: "⌂", name: "Dashboard", href: "/dashboard" },
  { icon: "▤", name: "My Courses", href: "#courses" },
  { icon: "◇", name: "Learning Paths", href: "/courses" },
  { icon: "◎", name: "Practice Questions", href: "/practice" },
  { icon: "✦", name: "AI Tutor", href: "/ai-tutor" },
  { icon: "☆", name: "Bookmarks", href: "/bookmarks" },
  { icon: "⚙", name: "Settings", href: "/settings" }
];

export default function Sidebar() {
  return (
    <aside className="h-fit rounded-2xl border border-blue-400/20 bg-gradient-to-b from-[#1D3A66] to-[#172B50] p-5">
      <h2 className="text-xl font-bold text-white">
        CodeBuddy
      </h2>

      <p className="mt-1 text-xs text-sky-300">
        Student Workspace
      </p>

      <nav className="mt-8 flex flex-col gap-2">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
              link.name === "My Courses"
                ? "bg-blue-600 text-white"
                : "text-blue-100 hover:bg-blue-500/25"
            }`}
          >
            <span className="text-lg">
              {link.icon}
            </span>
            {link.name}
          </a>
        ))}
      </nav>

      <div className="mt-8 rounded-2xl bg-blue-600/20 p-4">
        <p className="text-sm text-sky-200">
          🔥 Learning Streak
        </p>
        <h3 className="mt-2 text-2xl font-bold text-white">
          7 Days
        </h3>
        <p className="mt-2 text-xs text-blue-200">
          Keep up the great work!
        </p>
      </div>

      <div className="mt-4 rounded-2xl bg-[#1B3255] p-4">
        <p className="text-sm text-sky-200">
          Today's Goal
        </p>
        <h3 className="mt-2 font-bold text-white">
          2 / 3 Topics
        </h3>
        <div className="mt-3 h-2 rounded-full bg-blue-950">
          <div className="h-full w-2/3 rounded-full bg-cyan-400" />
        </div>
      </div>
    </aside>
  );
}