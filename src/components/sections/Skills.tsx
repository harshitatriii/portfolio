import { Trophy, BadgeCheck, ArrowUpRight, Github } from "lucide-react";
import { skills, achievements, badges, certifications, contact } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="container-x scroll-mt-24 py-20 sm:py-28">
      <SectionHeading
        index="04"
        kicker="skills"
        title="The toolbox."
        description="Backend-leaning, but I can move across the stack when a feature needs it."
      />

      {/* skill groups */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.05}>
            <div className="h-full rounded-xl border border-line bg-ink-800/70 p-5 transition hover:border-accent/30">
              <div className="mb-3 flex items-center gap-2 font-mono text-sm">
                <span className="text-term">{">"}</span>
                <span className="text-accent">{group.label.toLowerCase().replace(/[\s&]+/g, "_")}</span>
                <span className="text-mute">()</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-surface/60 px-2.5 py-1 text-[13px] text-soft/90 transition hover:border-accent/40 hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* proof / achievements */}
      <Reveal delay={0.1}>
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-gradient-to-br from-ink-800 to-ink-700/40">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-term">
                <Trophy className="h-4 w-4" /> proof of work
              </div>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((b) => (
                  <div
                    key={b.label}
                    className="rounded-lg border border-line bg-ink-800/70 px-4 py-3 text-center"
                  >
                    <div className="font-display text-2xl font-bold text-accent">{b.value}</div>
                    <div className="mt-0.5 text-[11px] text-mute">{b.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <ul className="space-y-3">
              {achievements.map((a, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-soft/90">
                  <span className="mt-1 shrink-0 text-term">★</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* verifiable certificates */}
          <div className="flex flex-wrap items-center gap-3 border-t border-line/70 px-6 py-4 sm:px-8">
            <span className="font-mono text-[11px] uppercase tracking-widest text-mute">
              certified
            </span>
            {certifications.map((c) => (
              <a
                key={c.href}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-line bg-ink-800/70 px-3 py-2 text-sm text-soft/90 transition hover:border-term/40 hover:text-term"
              >
                <BadgeCheck className="h-4 w-4 text-term" />
                <span>{c.label}</span>
                <span className="text-mute">· {c.issuer}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-mute transition group-hover:text-term" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>

      {/* github contributions — a visual glimpse of consistent shipping */}
      <Reveal delay={0.15}>
        <a
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 block overflow-hidden rounded-xl border border-line bg-ink-800 transition hover:border-accent/40"
        >
          <div className="flex items-center gap-2 border-b border-line/80 bg-ink-700/70 px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-xs text-mute">
              {contact.githubUser} ~/contributions
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs text-mute transition group-hover:text-accent">
              <Github className="h-3.5 w-3.5" /> view profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <img
            src="/github-contributions.png"
            alt="Harshit Atri's GitHub contribution graph over the last year"
            loading="lazy"
            className="w-full"
          />
        </a>
      </Reveal>
    </section>
  );
}
