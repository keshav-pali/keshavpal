import Link from "next/link";
import { Download } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070d16]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-bold tracking-[0.2em] text-white uppercase">
          {PORTFOLIO_DATA.name}
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <Link href="/#projects" className="hover:text-cyan-400 transition">
            Projects
          </Link>
          <Link href="/#skills" className="hover:text-cyan-400 transition">
            Skills
          </Link>
          <Link href="/#research" className="hover:text-cyan-400 transition">
            Research
          </Link>
          <Link href="/contact" className="hover:text-cyan-400 transition">
            Contact
          </Link>
        </nav>

        <a
          href={PORTFOLIO_DATA.resumePath}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-100 hover:border-cyan-500/60 transition"
        >
          <Download className="h-3.5 w-3.5" />
          Resume
        </a>
      </div>
    </header>
  );
}