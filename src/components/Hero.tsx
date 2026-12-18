import { Mail, ArrowUpRight, Download } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 pt-14 pb-12 lg:grid-cols-[1.45fr_0.9fr] lg:items-center">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {PORTFOLIO_DATA.badge}
        </div>

        <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {PORTFOLIO_DATA.name}
        </h1>
        <p className="mt-2 text-xl font-medium text-slate-300">
          {PORTFOLIO_DATA.role}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {PORTFOLIO_DATA.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 transition"
          >
            View Projects
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.resumePath}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:border-slate-500 transition"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5 text-slate-300 hover:border-cyan-500/50 hover:text-white transition"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
          <a
            href={PORTFOLIO_DATA.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5 text-slate-300 hover:border-cyan-500/50 hover:text-white transition"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            aria-label="Email"
            className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5 text-slate-300 hover:border-cyan-500/50 hover:text-white transition"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {PORTFOLIO_DATA.locationStatus}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
          Quick Snapshot
        </p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {PORTFOLIO_DATA.stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800/90 bg-[#09111d] p-3.5"
            >
              <p className="text-lg font-bold text-cyan-300">{item.value}</p>
              <p className="mt-1 text-[11px] text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-slate-800/90 bg-[#09111d] p-3.5 text-xs text-slate-300">
          Priority Stack: <span className="text-white font-medium">Next.js • FastAPI • LangGraph • MongoDB</span>
        </div>
      </div>
    </section>
  );
}