import { PawGoodLuck } from "@/components/PawGoodLuck";
import { Quiz } from "@/components/Quiz";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(1200px_600px_at_50%_0%,rgba(255,255,255,0.85),rgba(219,238,251,1))] px-10 py-12">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
      </div>

      <PawGoodLuck />

      <main className="relative mx-auto flex w-full max-w-[1400px] items-center justify-center">
        <Quiz />
      </main>

      <div className="sr-only">
        Desktop-only experience. Use Tab to navigate options and buttons.
      </div>
    </div>
  );
}
