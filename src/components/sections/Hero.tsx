import { motion } from "framer-motion";
import { ArrowDownRight, FileDown, Github, Linkedin, Instagram, Mail, MapPin } from "lucide-react";
import { profile, contact, stats } from "../../data/content";
import { useTypewriter } from "../../hooks/useTypewriter";
import Terminal from "../terminal/Terminal";

export default function Hero() {
  const typed = useTypewriter(profile.rotatingTitles);

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      {/* ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[12%] h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />
        <div className="absolute top-40 -left-10 h-72 w-72 rounded-full bg-term/10 blur-[120px]" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        {/* ---- left: intro ---- */}
        <div>
          {profile.openToWork && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-term/30 bg-term/5 px-3 py-1 font-mono text-xs text-term"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-term opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-term" />
              </span>
              {profile.availability}
            </motion.div>
          )}

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-mono text-sm text-mute"
          >
            <span className="text-term">$</span> whoami
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-2 font-display text-5xl font-bold leading-[1.05] tracking-tight text-bright sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 font-mono text-lg text-soft sm:text-xl"
          >
            <span className="text-mute">{">"} </span>
            <span className="text-accent glow-text">{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-2.5 translate-y-0.5 animate-blink bg-accent" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-mute sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:shadow-glow"
            >
              View my work
              <ArrowDownRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={contact.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/60 px-5 py-3 text-sm font-semibold text-soft transition hover:border-accent/50 hover:text-accent"
            >
              <FileDown className="h-4 w-4" />
              Résumé
            </a>

            <div className="ml-1 flex items-center gap-1">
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
                  className="rounded-lg border border-line bg-surface/60 p-2.5 text-mute transition hover:border-accent/50 hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 flex items-center gap-2 font-mono text-xs text-mute"
          >
            <MapPin className="h-3.5 w-3.5" />
            {profile.location}
          </motion.div>
        </div>

        {/* ---- right: interactive terminal ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <Terminal />
        </motion.div>
      </div>

      {/* ---- stat strip ---- */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="container-x mt-16"
      >
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line/60 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-800/80 px-5 py-6">
              <div className="font-display text-3xl font-bold text-bright">
                {s.value}
                <span className="text-accent">{s.suffix}</span>
              </div>
              <div className="mt-1 text-xs leading-snug text-mute">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
