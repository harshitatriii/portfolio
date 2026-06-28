import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { profile, contact } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";
import { cn } from "../lib/utils";

const LINKS = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
];

export default function Navbar() {
  const active = useActiveSection(["home", ...LINKS.map((l) => l.id)]);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line/70 bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        {/* logo */}
        <a href="#home" className="group flex items-center gap-2 font-mono text-sm">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-accent/40 bg-accent/5 text-accent">
            {"</>"}
          </span>
          <span className="hidden sm:inline">
            <span className="text-term">{profile.handle}</span>
            <span className="text-mute">@{profile.host}</span>
          </span>
        </a>

        {/* desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={cn(
                "rounded-md px-3 py-2 font-mono text-sm transition",
                active === l.id ? "text-accent" : "text-mute hover:text-soft"
              )}
            >
              <span className="text-term/70">{String(i + 1).padStart(2, "0")}.</span> {l.label}
            </a>
          ))}
          <a
            href={contact.resume}
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/5 px-3.5 py-2 font-mono text-sm text-accent transition hover:bg-accent/10"
          >
            <FileDown className="h-4 w-4" />
            resume
          </a>
        </div>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-md border border-line p-2 text-soft md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-line/70 bg-ink/95 backdrop-blur-md md:hidden">
          <div className="container-x flex flex-col py-3">
            {LINKS.map((l, i) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-3 py-3 font-mono text-sm",
                  active === l.id ? "text-accent" : "text-soft"
                )}
              >
                <span className="text-term/70">{String(i + 1).padStart(2, "0")}.</span> {l.label}
              </a>
            ))}
            <a
              href={contact.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/5 px-3 py-3 font-mono text-sm text-accent"
            >
              <FileDown className="h-4 w-4" />
              resume.pdf
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
