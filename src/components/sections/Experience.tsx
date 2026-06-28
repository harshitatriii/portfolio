import { motion } from "framer-motion";
import { experience } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="container-x scroll-mt-24 py-20 sm:py-28">
      <SectionHeading
        index="02"
        kicker="experience"
        title="Where I've shipped code."
        description="Two internships, both backend-heavy — one in regulated FinTech, one in enterprise logistics. Real features, real users, real production incidents."
      />

      <div className="relative">
        {/* vertical rail */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-line to-transparent md:left-[9px]" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05}>
              <div className="relative pl-8 md:pl-12">
                {/* node */}
                <span className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center md:h-5 md:w-5">
                  <span className="absolute h-full w-full rounded-full bg-accent/20" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-accent shadow-glow" />
                </span>

                <div className="card p-5 sm:p-6 transition hover:border-accent/30">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-xl font-semibold text-bright">
                      {job.role}
                    </h3>
                    <span
                      className={
                        "font-mono text-xs " + (job.current ? "text-term" : "text-mute")
                      }
                    >
                      {job.start} — {job.end}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm">
                    <span className="text-accent">{job.company}</span>
                    <span className="text-mute">·</span>
                    <span className="text-mute">{job.location}</span>
                  </div>

                  <p className="mt-3 text-sm italic text-mute">{job.blurb}</p>

                  <ul className="mt-4 space-y-2.5">
                    {job.highlights.map((h, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.05 * j }}
                        className="flex gap-3 text-sm leading-relaxed text-soft/90"
                      >
                        <span className="mt-1.5 shrink-0 text-accent">▹</span>
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.stack.map((t) => (
                      <span key={t} className="pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
