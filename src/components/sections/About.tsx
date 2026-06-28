import { GraduationCap, MapPin, Briefcase, Terminal as TerminalIcon } from "lucide-react";
import { profile, education, contact } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const facts = [
  { icon: MapPin, label: "Based in", value: profile.location },
  { icon: Briefcase, label: "Currently", value: "Backend Engineer @ Frax Digital" },
  { icon: GraduationCap, label: "Education", value: `${education.degree.split(",")[0]} · ${education.period}` },
  { icon: TerminalIcon, label: "Focus", value: "Django REST · PostgreSQL · Java/Spring" },
];

export default function About() {
  return (
    <section id="about" className="container-x scroll-mt-24 py-20 sm:py-28">
      <SectionHeading index="01" kicker="about" title="Backend engineer, end-to-end." />

      <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.1fr]">
        {/* photo */}
        <Reveal>
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-term/20 blur-xl" />
            <div className="overflow-hidden rounded-xl border border-line bg-ink-800">
              <div className="flex items-center gap-2 border-b border-line/80 bg-ink-700/80 px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-mute">harshit_atri.jpg</span>
              </div>
              <div className="relative">
                <img
                  src="/harshit-headshot.jpg"
                  alt="Harshit Atri"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top grayscale-[15%] transition duration-500 hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              </div>
            </div>
            <div className="absolute -bottom-4 -right-3 rounded-lg border border-term/30 bg-ink-800 px-3 py-2 font-mono text-xs text-term shadow-glow-green">
              <span className="text-mute">status:</span> available ●
            </div>
          </div>
        </Reveal>

        {/* bio */}
        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-soft">{profile.summary}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 leading-relaxed text-mute">
              At <span className="text-accent">Frax Digital</span> bugs aren't cosmetic — they move
              real money. So I care about correctness, tests around critical paths, and being the
              person who can trace a payout discrepancy back through the fee logic and fix it —
              happiest debugging something gnarly in CloudWatch when it actually matters.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded-lg border border-line bg-surface/50 p-4"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-mute">
                      {label}
                    </div>
                    <div className="text-sm text-soft">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 rounded-lg border border-line bg-ink-800/60 p-4 font-mono text-sm">
              <span className="text-mute"># education</span>
              <div className="mt-1 text-soft">
                {education.degree} —{" "}
                <span className="text-accent">{education.school}</span>
              </div>
              <div className="text-mute">
                {education.detail} · {education.period}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <a
              href={`mailto:${contact.email}`}
              className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-accent link-underline"
            >
              {">"} let's talk →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
