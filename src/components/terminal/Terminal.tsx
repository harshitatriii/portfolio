import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { profile, contact } from "../../data/content";
import { commands, navTargets, type CommandContext } from "./commands";

type Entry = { input: string; output: ReactNode };

const PROMPT = (
  <span className="shrink-0 select-none font-mono">
    <span className="text-term">{profile.handle}</span>
    <span className="text-mute">@</span>
    <span className="text-accent">{profile.host}</span>
    <span className="text-mute">:</span>
    <span className="text-signal">~</span>
    <span className="text-mute">$ </span>
  </span>
);

const SUGGESTIONS = ["help", "about", "projects", "experience", "skills", "contact"];

export default function Terminal() {
  const [history, setHistory] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [past, setPast] = useState<string[]>([]); // command history for ↑/↓
  const [cursor, setCursor] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const ctx: CommandContext = {
    clear: () => setHistory([]),
    goto: (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
    openResume: () => window.open(contact.resume, "_blank"),
    listNames: () => ["about", "experience", "projects", "skills", "contact"],
  };

  // Welcome banner on first mount
  useEffect(() => {
    setHistory([
      {
        input: "",
        output: (
          <div className="space-y-1">
            <pre className="text-[10px] leading-tight text-accent/90 sm:text-xs">{`  _  _   __ _ _ _ ___ _  _ _ _____
 | || | / _\` | '_(_-< ' \\| |  _|_ /
 |_||_| \\__,_|_| /__/_||_|_|\\__/__|`}</pre>
            <div className="text-mute">
              Welcome. This is an interactive terminal — type{" "}
              <span className="text-term">help</span> to explore, or just read on below.
            </div>
          </div>
        ),
      },
    ]);
  }, []);

  // Keep view pinned to the latest output
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) {
      setHistory((h) => [...h, { input: raw, output: null }]);
      return;
    }

    const [name, ...args] = trimmed.split(/\s+/);
    const key = name.toLowerCase();
    const cmd = commands[key];

    let output: ReactNode;
    if (cmd) {
      output = cmd.run(args, ctx);
    } else {
      output = (
        <div className="text-[#ff7a7a]">
          command not found: <span className="text-soft">{key}</span> — try{" "}
          <span className="text-term">help</span>
        </div>
      );
    }

    if (key !== "clear") {
      setHistory((h) => [...h, { input: trimmed, output }]);
    }

    // Typing a section name also scrolls you there
    if (navTargets[key]) {
      setTimeout(() => ctx.goto(navTargets[key]), 250);
    }

    setPast((p) => [...p, trimmed]);
    setCursor(-1);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      runCommand(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!past.length) return;
      const next = cursor < 0 ? past.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(past[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor < 0) return;
      const next = cursor + 1;
      if (next >= past.length) {
        setCursor(-1);
        setValue("");
      } else {
        setCursor(next);
        setValue(past[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = Object.keys(commands).find((c) => c.startsWith(value.toLowerCase()) && value);
      if (match) setValue(match);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  }

  return (
    <div
      className="flex h-[26rem] flex-col overflow-hidden rounded-xl border border-line bg-ink-800/95 shadow-glow backdrop-blur sm:h-[28rem]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-line/80 bg-ink-700/90 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-mute">
          {profile.handle}@{profile.host}: ~
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] text-term">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-term opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-term" />
          </span>
          online
        </span>
      </div>

      {/* output */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-dots p-4 font-mono text-[13px] leading-relaxed"
      >
        {history.map((entry, i) => (
          <div key={i} className="mb-2">
            {entry.input !== "" && (
              <div className="flex">
                {PROMPT}
                <span className="text-soft">{entry.input}</span>
              </div>
            )}
            {entry.output && <div className="mt-1 text-soft/90">{entry.output}</div>}
          </div>
        ))}

        {/* live input line */}
        <div className="flex items-center">
          {PROMPT}
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            aria-label="terminal input"
            className="flex-1 bg-transparent font-mono text-soft caret-accent outline-none"
          />
        </div>
      </div>

      {/* quick suggestions */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-line/80 bg-ink-700/60 px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-mute">try</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => {
              runCommand(s);
              inputRef.current?.focus();
            }}
            className="rounded border border-line bg-ink-800/80 px-2 py-0.5 font-mono text-[11px] text-soft/90 transition hover:border-accent/50 hover:text-accent"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
