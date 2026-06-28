import { ArrowUpRight, Github, FolderGit2 } from "lucide-react";
import { projects, contact, type Project } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { cn } from "../../lib/utils";

const accentMap: Record<NonNullable<Project["accent"]>, string> = {
  cyan: "text-accent",
  green: "text-term",
  purple: "text-signal",
};

export default function Projects() {
  return (
    <section id="projects" className="container-x scroll-mt-24 py-20 sm:py-28">
      <SectionHeading
        index="03"
        kicker="projects"
        title="Things I've built."
        description="Full-stack systems beyond my day job — built to solve a real problem, not just to fill a portfolio."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const accent = accentMap[p.accent ?? "cyan"];
          return (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ink-800/80 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card">
                {/* title bar */}
                <div className="flex items-center gap-2 border-b border-line/80 bg-ink-700/70 px-4 py-2.5">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                  <span className="ml-2 font-mono text-xs text-mute">
                    ~/projects/{p.name.toLowerCase().split(/[^a-z]+/)[0]}
                  </span>
                  <FolderGit2 className={cn("ml-auto h-4 w-4", accent)} />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-bright">{p.name}</h3>
                    <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className={cn("mt-1 font-mono text-sm", accent)}>{p.tagline}</p>

                  <p className="mt-3 text-sm leading-relaxed text-mute">{p.description}</p>

                  <ul className="mt-4 space-y-1.5">
                    {p.highlights.map((h, j) => (
                      <li key={j} className="flex gap-2 text-sm text-soft/90">
                        <span className={cn("mt-1.5 shrink-0", accent)}>▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <span key={t} className="pill">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-4 border-t border-line/60 pt-4">
                      {p.links?.length ? (
                        p.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-soft transition hover:text-accent"
                          >
                            {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ))
                      ) : (
                        <a
                          href={contact.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-mute transition hover:text-accent"
                        >
                          <Github className="h-3.5 w-3.5" /> more on GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <a
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-accent link-underline"
        >
          {">"} see more on github →
        </a>
      </Reveal>
    </section>
  );
}
