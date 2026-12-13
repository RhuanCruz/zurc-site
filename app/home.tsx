"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { experience } from "./experience";
import { projects } from "./projects";

type Lang = "en" | "pt";

const copy = {
  en: {
    bio: "Software engineer in Brazil, tech lead at Opus Hub building AI agents and e-commerce integrations, and founder of Kleos. On the side, I ship my own products: AI agents, iOS and macOS apps.",
    projects: "Projects",
    experience: "Experience",
    showAll: "Show all",
    showLess: "Show less",
    resume: "Résumé",
    time: "for me in Brazil",
    its: "It's",
  },
  pt: {
    bio: "Engenheiro de software no Brasil, líder técnico na Opus Hub construindo agentes de IA e integrações para e-commerce, e fundador do Kleos. Por fora, lanço produtos próprios: agentes de IA, apps iOS e macOS.",
    projects: "Projetos",
    experience: "Experiência",
    showAll: "Ver todos",
    showLess: "Ver menos",
    resume: "Currículo",
    time: "aqui no Brasil",
    its: "São",
  },
} as const;

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "America/Sao_Paulo", hourCycle: "h23", ...opts });

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function Arrow() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-neutral-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-700">
      <path d="M4 10l6-6M5 4h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [all, setAll] = useState(false);
  const now = useClock();
  const t = copy[lang];
  const visible = all ? projects : projects.slice(0, 6);
  const full = now ? fmt({ hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(now) : "--:--:--";
  const short = now ? fmt({ hour: "2-digit", minute: "2-digit" }).format(now) : "--:--";

  const iconLink = "inline-flex items-center justify-center rounded-md p-1.5 text-neutral-500 transition hover:bg-black/5 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-neutral-900";

  return (
    <main className="mx-auto w-full max-w-[820px] px-6 pb-16 pt-16 sm:px-16 sm:pt-20">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/icons/avatar.webp" alt="Rhuan Cruz" width={40} height={40} priority className="rounded-xl" />
          <h1 className="text-lg font-semibold tracking-tight">Rhuan Cruz</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "pt" : "en")}
            aria-label={lang === "en" ? "Mudar para português" : "Switch to English"}
            className="rounded-md px-1.5 py-1 font-mono text-xs text-neutral-600 transition hover:bg-black/5 hover:text-neutral-900"
          >
            {lang === "en" ? "PT" : "EN"}
          </button>
          <span className="font-mono text-sm tabular-nums text-neutral-600" suppressHydrationWarning>{full}</span>
        </div>
      </header>

      <p className="mt-7 text-[15px] leading-7 text-muted">{t.bio}</p>
      <p className="mt-3 text-[15px]">
        <a href="/curriculo-rhuan-cruz.pdf" className="underline decoration-neutral-300 underline-offset-4 transition hover:decoration-neutral-900">
          {t.resume}
        </a>
      </p>

      <section className="mt-12" aria-labelledby="projects">
        <div className="mb-3 flex items-center justify-between text-sm text-neutral-600">
          <h2 id="projects">{t.projects}</h2>
          <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="transition hover:text-neutral-900">
            {all ? t.showLess : `${t.showAll} ${projects.length}`}
          </button>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {visible.map((p, i) => (
            <li key={p.id}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_0_0_1px_rgba(0,0,0,0.04)] transition hover:shadow-[0_6px_24px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.05)] focus-visible:outline-2 focus-visible:outline-neutral-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Image src={`/icons/${p.id}.webp`} alt="" width={24} height={24} className="size-6 shrink-0 rounded-md" />
                    <span className="truncate text-[15px] font-medium">{p.name}</span>
                  </div>
                  <Arrow />
                </div>
                <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-neutral-500">{p.description[lang]}</p>
                <div className="relative mt-4 h-40 overflow-hidden rounded-t-xl" style={{ background: `linear-gradient(180deg, ${p.tint}, #fff 90%)` }}>
                  <Image
                    src={`/previews/${p.id}.webp`}
                    alt={`${p.name} preview`}
                    width={900}
                    height={562}
                    sizes="(min-width: 640px) 340px, 90vw"
                    priority={i < 2}
                    className="absolute inset-x-4 top-4 w-[calc(100%-2rem)] rounded-lg border border-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
                  />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="experience">
        <h2 id="experience" className="mb-3 text-sm text-neutral-600">{t.experience}</h2>
        <ol className="flex flex-col">
          {experience.map((item) => (
            <li key={item.org} className="grid gap-1 border-t border-black/5 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
              <p className="font-mono text-xs leading-6 tabular-nums text-neutral-500">{item.period[lang]}</p>
              <div>
                <p className="text-[15px] font-medium">
                  {item.org} <span className="font-normal text-neutral-500">· {item.role[lang]}</span>
                </p>
                <p className="mt-1 text-sm leading-6 text-neutral-500">{item.summary[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-14 flex items-center justify-between text-sm text-neutral-600">
        <p suppressHydrationWarning>
          {t.its} {short} {t.time}.
        </p>
        <nav aria-label="Social" className="flex items-center gap-1">
          <a href="mailto:rhanvictor2011cruz@gmail.com" aria-label="Email" className={iconLink}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
          </a>
          <a href="https://github.com/RhuanCruz" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <svg width="18" height="18" viewBox="0 0 32 32" fill="currentColor"><path d="M16 0C7.16 0 0 7.16 0 16c0 7.07 4.58 13.06 10.94 15.18.8.15 1.09-.35 1.09-.77v-2.7c-4.45.97-5.39-2.14-5.39-2.14-.73-1.85-1.78-2.34-1.78-2.34-1.45-.99.11-.97.11-.97 1.6.11 2.45 1.65 2.45 1.65 1.43 2.45 3.75 1.74 4.66 1.33.14-1.04.56-1.74 1.02-2.14-3.55-.4-7.29-1.78-7.29-7.91 0-1.75.62-3.17 1.65-4.29-.17-.4-.72-2.03.16-4.23 0 0 1.34-.43 4.4 1.64a15.2 15.2 0 018 0c3.05-2.07 4.39-1.64 4.39-1.64.88 2.2.33 3.83.16 4.23 1.03 1.12 1.65 2.54 1.65 4.29 0 6.14-3.75 7.5-7.3 7.89.58.5 1.09 1.47 1.09 2.96v4.39c0 .43.29.93 1.1.77C27.42 29.05 32 23.06 32 16 32 7.16 24.84 0 16 0z" /></svg>
          </a>
          <a href="https://www.linkedin.com/in/rhuan-cruz/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
          </a>
        </nav>
      </footer>
    </main>
  );
}
