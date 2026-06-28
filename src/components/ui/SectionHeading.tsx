import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string; // e.g. "01"
  kicker: string; // e.g. "experience"
  title: string;
  description?: string;
};

/**
 * Consistent section header: a mono "// 01 experience" kicker,
 * a big display title, and an optional description line.
 */
export default function SectionHeading({
  index,
  kicker,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <Reveal>
        <div className="mb-4 flex items-center gap-3 font-mono text-xs">
          <span className="text-term">{"//"}</span>
          <span className="text-accent">{index}</span>
          <span className="uppercase tracking-[0.25em] text-mute">{kicker}</span>
          <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display text-3xl font-bold tracking-tight text-bright sm:text-4xl md:text-[2.7rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-2xl text-balance text-base leading-relaxed text-mute">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
