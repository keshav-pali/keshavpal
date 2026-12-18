import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="text-xl font-semibold text-white">Core Tech Stack</h2>
      <div className="mt-5 grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 md:grid-cols-3">
        {Object.entries(PORTFOLIO_DATA.skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {group}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-slate-800 bg-[#08101c] px-2.5 py-1 text-xs text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}