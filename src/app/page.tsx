import KanbanBoard from "@/components/KanbanBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-zinc-100 via-white to-zinc-200 dark:from-zinc-950 dark:via-black dark:to-zinc-900 text-zinc-900 dark:text-zinc-100">
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-white/70 dark:bg-black/40 border-b border-zinc-200/50 dark:border-zinc-800/50">
        <div className="flex items-center justify-between p-6 max-w-7xl mx-auto">
          <div>
            <h1 className="text-2xl font-black tracking-tight bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              GitPriority
            </h1>
            <p className="text-xs text-zinc-500 mt-1">
              Priorização RICE Automática via IA
            </p>
          </div>

          <div className="text-[10px] font-mono text-zinc-400">
            v1.0.0
          </div>
        </div>
      </header>

      <section className="p-6 max-w-7xl mx-auto">
        <KanbanBoard />
      </section>
    </main>
  );
}
