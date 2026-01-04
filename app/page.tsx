import { TodoList } from "@/components/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 font-[family-name:var(--font-geist-sans)] selection:bg-blue-100 dark:selection:bg-blue-900 pt-12 sm:pt-20 pb-20 px-4">
      <main className="w-full">
        <TodoList />
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 text-center text-xs text-zinc-400 dark:text-zinc-600 bg-gradient-to-t from-white/80 dark:from-zinc-900/80 to-transparent pointer-events-none">
        <p>Simple & Elegant To-Do List</p>
      </footer>
    </div>
  );
}
