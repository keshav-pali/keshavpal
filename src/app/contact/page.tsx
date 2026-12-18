import Link from "next/link";
import { Phone, Mail, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function ContactPage() {
  const contactCards = [
    {
      label: "Phone",
      value: PORTFOLIO_DATA.phone,
      href: `tel:${PORTFOLIO_DATA.phone.replace(/\s+/g, "")}`,
      icon: <Phone className="h-5 w-5 text-cyan-400" />,
      external: false,
    },
    {
      label: "Email",
      value: PORTFOLIO_DATA.email,
      href: `mailto:${PORTFOLIO_DATA.email}`,
      icon: <Mail className="h-5 w-5 text-cyan-400" />,
      external: false,
    },
    {
      label: "GitHub",
      value: "github.com/keshav-pali",
      href: PORTFOLIO_DATA.github,
      icon: (
        <svg className="h-5 w-5 fill-cyan-400" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
      external: true,
    },
    {
      label: "LinkedIn",
      value: "View LinkedIn Profile",
      href: PORTFOLIO_DATA.linkedin,
      icon: (
        <svg className="h-5 w-5 fill-cyan-400" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
      external: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#070d16] text-slate-100">
      <Navbar />
      <main className="mx-auto flex max-w-2xl flex-col px-6 py-16">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">
          Contact
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Direct ways to reach {PORTFOLIO_DATA.name}.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {contactCards.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:border-cyan-500/50 transition"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl border border-slate-800 bg-[#09111d] p-2.5">
                  {item.icon}
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-400 transition" />
              </div>
              <div className="mt-5">
                <p className="text-xs font-medium text-slate-400">{item.label}</p>
                <p className="mt-1 break-all text-sm font-semibold text-white">
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
