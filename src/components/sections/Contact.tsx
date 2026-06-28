import { useState } from "react";
import { Github, Linkedin, Instagram, Mail, Phone, Send, FileDown, Check, Loader2 } from "lucide-react";
import { contact, profile } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type Status = "idle" | "sending" | "sent" | "error";

const channels = [
  { icon: Mail, label: "email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, label: "phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
  { icon: Github, label: "github", value: contact.githubUser, href: contact.github },
  { icon: Linkedin, label: "linkedin", value: contact.linkedinUser, href: contact.linkedin },
  { icon: Instagram, label: "instagram", value: contact.instagramUser, href: contact.instagram },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // No Formspree id configured → fall back to opening the user's mail client.
    if (!contact.formspreeId) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      return;
    }

    try {
      setStatus("sending");
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="container-x scroll-mt-24 py-20 sm:py-28">
      <SectionHeading
        index="05"
        kicker="contact"
        title="Let's build something."
        description={`I'm ${profile.availability.toLowerCase()}. The fastest way to reach me is the form — or just say hi on any channel below.`}
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        {/* left: pitch + channels */}
        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-soft">
              Got a backend problem worth solving, a team that ships, or just a question about
              anything I've built? My inbox is open.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-2">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-line bg-surface/40 px-4 py-3 transition hover:border-accent/40"
                >
                  <Icon className="h-5 w-5 text-accent" />
                  <span className="font-mono text-xs uppercase tracking-wider text-mute">
                    {label}
                  </span>
                  <span className="ml-auto font-mono text-sm text-soft group-hover:text-accent">
                    {value}
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <a
              href={contact.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line bg-surface/40 px-4 py-3 font-mono text-sm text-soft transition hover:border-accent/40 hover:text-accent"
            >
              <FileDown className="h-4 w-4" /> download résumé.pdf
            </a>
          </Reveal>
        </div>

        {/* right: form */}
        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-xl border border-line bg-ink-800/80"
          >
            <div className="flex items-center gap-2 border-b border-line/80 bg-ink-700/70 px-4 py-2.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-mute">new_message.sh</span>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <Field label="name">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Recruiter"
                  className="input"
                />
              </Field>
              <Field label="email">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="input"
                />
              </Field>
              <Field label="message">
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="We're hiring a backend engineer and your FinTech work caught our eye…"
                  className="input resize-none"
                />
              </Field>

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:shadow-glow disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> sending…
                  </>
                ) : status === "sent" ? (
                  <>
                    <Check className="h-4 w-4" /> {contact.formspreeId ? "message sent" : "opening your mail app…"}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> send message
                  </>
                )}
              </button>

              {status === "error" && (
                <p className="text-center font-mono text-xs text-[#ff7a7a]">
                  Something went wrong — email me directly at {contact.email}.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>

      {/* styles for inputs (scoped utility) */}
      <style>{`
        .input {
          width: 100%;
          border-radius: 0.5rem;
          border: 1px solid #1d2738;
          background: rgba(10,14,20,0.6);
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          color: #e6edf5;
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .input::placeholder { color: #5b6878; }
        .input:focus { border-color: rgba(34,211,238,0.5); box-shadow: 0 0 0 3px rgba(34,211,238,0.1); }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-mute">
        <span className="text-accent">$</span> {label}
      </span>
      {children}
    </label>
  );
}
