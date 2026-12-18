import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function Footer() {
  return (
    <footer id="contact" className="mt-10 border-t border-slate-800/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Let&apos;s Connect —{" "}
          <a href={`mailto:${PORTFOLIO_DATA.email}`} className="text-slate-200 hover:text-cyan-400">
            {PORTFOLIO_DATA.email}
          </a>
        </p>
        <div className="flex items-center gap-5">
          <a href={PORTFOLIO_DATA.github} target="_blank" rel="noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
            LinkedIn
          </a>
          <span>NIT Trichy • India</span>
        </div>
      </div>
    </footer>
  );
}