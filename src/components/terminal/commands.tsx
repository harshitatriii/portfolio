import type { ReactNode } from "react";
import {
  profile,
  contact,
  experience,
  projects,
  skills,
  education,
  achievements,
  stats,
} from "../../data/content";

export type CommandContext = {
  clear: () => void;
  goto: (id: string) => void;
  openResume: () => void;
  listNames: () => string[];
};

export type Command = {
  desc: string;
  hidden?: boolean;
  run: (args: string[], ctx: CommandContext) => ReactNode;
};

/* ---------- small presentational helpers ---------- */

const Line = ({ children }: { children: ReactNode }) => (
  <div className="leading-relaxed">{children}</div>
);

const Muted = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`text-mute ${className}`}>{children}</span>
);

const Accent = ({ children }: { children: ReactNode }) => (
  <span className="text-accent">{children}</span>
);

const Green = ({ children }: { children: ReactNode }) => (
  <span className="text-term">{children}</span>
);

const TagRow = ({ items }: { items: string[] }) => (
  <div className="mt-1 flex flex-wrap gap-1.5">
    {items.map((t) => (
      <span
        key={t}
        className="rounded border border-line bg-ink-700/60 px-1.5 py-0.5 text-[11px] text-soft/90"
      >
        {t}
      </span>
    ))}
  </div>
);

/* ---------- the command registry ---------- */

export const commands: Record<string, Command> = {
  help: {
    desc: "show available commands",
    run: () => {
      const visible = Object.entries(commands).filter(([, c]) => !c.hidden);
      return (
        <div className="space-y-0.5">
          <Line>
            <Muted>Type a command and hit </Muted>
            <Accent>enter</Accent>
            <Muted>. Try </Muted>
            <Green>projects</Green>
            <Muted>, </Muted>
            <Green>experience</Green>
            <Muted> or </Muted>
            <Green>contact</Green>
            <Muted>.</Muted>
          </Line>
          <div className="mt-2 grid grid-cols-1 gap-x-8 gap-y-0.5 sm:grid-cols-2">
            {visible.map(([name, c]) => (
              <Line key={name}>
                <Accent>{name.padEnd(12)}</Accent>
                <Muted>{c.desc}</Muted>
              </Line>
            ))}
          </div>
          <Line>
            <Muted className="text-xs">
              Tip: ↑/↓ for history · Tab to autocomplete · type a section name to jump there.
            </Muted>
          </Line>
        </div>
      );
    },
  },

  about: {
    desc: "who is Harshit?",
    run: () => (
      <div className="space-y-1.5">
        <Line>
          <Accent>{profile.name}</Accent>
          <Muted> — {profile.role} · {profile.location}</Muted>
        </Line>
        <Line>{profile.summary}</Line>
        <Line>
          <Muted>Status: </Muted>
          <Green>● {profile.availability}</Green>
        </Line>
      </div>
    ),
  },

  whoami: {
    desc: "alias for about",
    hidden: true,
    run: (_a, ctx) => commands.about.run([], ctx),
  },

  experience: {
    desc: "where I've shipped code",
    run: () => (
      <div className="space-y-3">
        {experience.map((job) => (
          <div key={job.company}>
            <Line>
              <Accent>{job.role}</Accent>
              <Muted> @ {job.company}</Muted>
            </Line>
            <Line>
              <Muted className="text-xs">
                {job.start} – {job.end} · {job.location}
              </Muted>
            </Line>
            <Line>{job.blurb}</Line>
            <TagRow items={job.stack} />
          </div>
        ))}
        <Line>
          <Muted className="text-xs">→ scroll to the Experience section for full details.</Muted>
        </Line>
      </div>
    ),
  },

  work: { desc: "alias for experience", hidden: true, run: (_a, ctx) => commands.experience.run([], ctx) },

  projects: {
    desc: "things I've built",
    run: () => (
      <div className="space-y-3">
        {projects.map((p, i) => (
          <div key={p.name}>
            <Line>
              <Green>[{i + 1}]</Green> <Accent>{p.name}</Accent>
            </Line>
            <Line>
              <Muted>{p.tagline}</Muted>
            </Line>
            <TagRow items={p.stack} />
          </div>
        ))}
      </div>
    ),
  },

  skills: {
    desc: "my toolbox",
    run: () => (
      <div className="space-y-1">
        {skills.map((g) => (
          <Line key={g.label}>
            <Accent>{g.label.padEnd(11)}</Accent>
            <Muted>{g.items.join(" · ")}</Muted>
          </Line>
        ))}
      </div>
    ),
  },

  education: {
    desc: "academic background",
    run: () => (
      <div className="space-y-0.5">
        <Line>
          <Accent>{education.degree}</Accent>
        </Line>
        <Line>
          <Muted>
            {education.school} · {education.detail} · {education.period}
          </Muted>
        </Line>
      </div>
    ),
  },

  achievements: {
    desc: "proof of work",
    run: () => (
      <div className="space-y-0.5">
        {achievements.map((a, i) => (
          <Line key={i}>
            <Green>★</Green> <span>{a}</span>
          </Line>
        ))}
      </div>
    ),
  },

  stats: {
    desc: "the numbers",
    run: () => (
      <div className="space-y-0.5">
        {stats.map((s) => (
          <Line key={s.label}>
            <Accent>
              {s.value}
              {s.suffix}
            </Accent>{" "}
            <Muted>{s.label}</Muted>
          </Line>
        ))}
      </div>
    ),
  },

  contact: {
    desc: "get in touch",
    run: () => (
      <div className="space-y-0.5">
        <Line>
          <Muted>email </Muted>
          <a className="text-accent underline-offset-2 hover:underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </Line>
        <Line>
          <Muted>phone </Muted>
          <span className="text-soft">{contact.phone}</span>
        </Line>
        <Line>
          <Muted>ghub  </Muted>
          <a className="text-accent underline-offset-2 hover:underline" href={contact.github} target="_blank" rel="noreferrer">
            {contact.github.replace("https://", "")}
          </a>
        </Line>
        <Line>
          <Muted>linkd </Muted>
          <a className="text-accent underline-offset-2 hover:underline" href={contact.linkedin} target="_blank" rel="noreferrer">
            linkedin.com/in/{contact.linkedinUser}
          </a>
        </Line>
        <Line>
          <Muted>insta </Muted>
          <a className="text-accent underline-offset-2 hover:underline" href={contact.instagram} target="_blank" rel="noreferrer">
            instagram.com/{contact.instagramUser}
          </a>
        </Line>
      </div>
    ),
  },

  socials: { desc: "alias for contact", hidden: true, run: (_a, ctx) => commands.contact.run([], ctx) },

  resume: {
    desc: "open my resume (PDF)",
    run: (_args, ctx) => {
      ctx.openResume();
      return (
        <Line>
          <Green>opening resume…</Green>{" "}
          <a className="text-accent underline-offset-2 hover:underline" href={contact.resume} target="_blank" rel="noreferrer">
            {contact.resume}
          </a>
        </Line>
      );
    },
  },

  ls: {
    desc: "list sections",
    run: (_args, ctx) => (
      <div className="flex flex-wrap gap-x-4 gap-y-0.5">
        {ctx.listNames().map((n) => (
          <span key={n} className="text-accent">
            {n}/
          </span>
        ))}
      </div>
    ),
  },

  echo: {
    desc: "echo <text>",
    hidden: true,
    run: (args) => <Line>{args.join(" ")}</Line>,
  },

  sudo: {
    desc: "nice try",
    hidden: true,
    run: () => (
      <Line>
        <span className="text-[#ff7a7a]">
          Permission denied: hiring this developer requires no elevated privileges — just an email. 😉
        </span>
      </Line>
    ),
  },

  clear: {
    desc: "clear the screen",
    run: (_args, ctx) => {
      ctx.clear();
      return null;
    },
  },
};

/** Section ids that double as navigable commands (e.g. typing "about"). */
export const navTargets: Record<string, string> = {
  about: "about",
  experience: "experience",
  work: "experience",
  projects: "projects",
  skills: "skills",
  contact: "contact",
};
