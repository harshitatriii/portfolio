import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type WindowFrameProps = {
  title?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** little label on the right of the title bar, e.g. a language */
  badge?: string;
  glow?: boolean;
};

/**
 * macOS / IDE style window chrome — traffic-light dots + a title bar.
 * The recurring visual motif that ties the whole "terminal" theme together.
 */
export default function WindowFrame({
  title,
  children,
  className,
  bodyClassName,
  badge,
  glow,
}: WindowFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-ink-800/90 shadow-card backdrop-blur",
        glow && "shadow-glow",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-line/80 bg-ink-700/80 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        {title && (
          <span className="ml-3 truncate font-mono text-xs text-mute">{title}</span>
        )}
        {badge && (
          <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-accent/70">
            {badge}
          </span>
        )}
      </div>
      <div className={cn("p-4 sm:p-5", bodyClassName)}>{children}</div>
    </div>
  );
}
