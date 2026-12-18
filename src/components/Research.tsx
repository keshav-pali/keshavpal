import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function Research() {
  return (
    <section id="research" className="mx-auto max-w-6xl px-6 py-4">
      <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 px-6 py-4 text-sm text-slate-200">
        {PORTFOLIO_DATA.researchNote}
      </div>
    </section>
  );
}