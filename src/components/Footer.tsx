import { ArrowUp, Github, Linkedin, Instagram, Mail, GitBranch } from "lucide-react";
import { profile, contact } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line/70 bg-ink-800/40">
      {/* VS Code-style status bar */}
      <div className="bg-accent/10 ">
        <div className="container-x flex flex-wrap items-center gap-x-5 gap-y-1 py-1.5 font-mono text-[11px] text-mute">
          <span className="flex items-center gap-1.5 text-term">
            <GitBranch className="h-3 w-3" /> main
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-term" /> {profile.availability}
          </span>
          <span className="ml-auto hidden sm:inline">UTF-8</span>
          <span className="hidden sm:inline">TypeScript React</span>
          <span>Ln {year}, Col 1</span>
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div>
          <a href="#home" className="font-mono text-sm">
            <span className="text-term">{profile.handle}</span>
            <span className="text-mute">@{profile.host}</span>
          </a>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-mute">
            Designed & built from scratch by {profile.name} with React, Tailwind & Framer Motion.
            No template. © {year}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: contact.github, label: "GitHub" },
            { icon: Linkedin, href: contact.linkedin, label: "LinkedIn" },
            { icon: Instagram, href: contact.instagram, label: "Instagram" },
            { icon: Mail, href: `mailto:${contact.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="rounded-lg border border-line bg-surface/50 p-2.5 text-mute transition hover:border-accent/50 hover:text-accent"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-lg border border-accent/40 bg-accent/5 p-2.5 text-accent transition hover:bg-accent/10"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
