import { Beaker, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#3b82f640,transparent_60%)]" />
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="relative z-10 max-w-3xl px-6 text-center">
        {/* Logo */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
          <Beaker className="h-10 w-10 text-cyan-400" />
        </div>

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
          <Sparkles className="h-4 w-4" />
          Building Something Amazing
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          LAB
        </h1>

        <h2 className="mt-4 text-3xl font-semibold text-white/90 md:text-5xl">
          Coming Soon
        </h2>

        {/* Description */}
        <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-gray-400">
          We are crafting bold ideas, experimenting with new technologies,
          and building products that make an impact.
          Stay tuned—something exciting is on the way.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
          <button className="rounded-full bg-cyan-500 px-8 py-3 font-semibold text-white transition hover:bg-cyan-400">
            Stay Tuned
          </button>

          <button className="rounded-full border border-white/20 px-8 py-3 font-semibold transition hover:bg-white/10">
            Learn More
          </button>
        </div>

        {/* Footer */}
        <p className="mt-16 text-sm tracking-[0.3em] uppercase text-gray-500">
          Creative Lab • Innovation • Design • Technology
        </p>
      </div>
    </main>
  );
}