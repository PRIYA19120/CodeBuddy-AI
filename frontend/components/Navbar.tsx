export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-blue-400/20 bg-[#101F38] px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 font-bold text-white">
          {"</>"}
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">
            CodeBuddy AI
          </h1>
          <p className="text-xs text-sky-300">
            Learn • Code • Grow
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xl text-sky-300">♢</span>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
          PJ
        </div>
      </div>
    </header>
  );
}