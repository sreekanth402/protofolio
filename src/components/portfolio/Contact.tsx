import { Mail, Phone, MapPin, Send, Github, Linkedin, Code2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Reveal, SectionHeader } from "./Section";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSending(true);
    const subject = encodeURIComponent(`Portfolio contact from ${parsed.data.name}`);
    const body = encodeURIComponent(`${parsed.data.message}\n\n— ${parsed.data.name} (${parsed.data.email})`);
    window.location.href = `mailto:ksreekanthreddy333@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => { setSending(false); toast.success("Opening your email client…"); }, 600);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      {/* map-like background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none"
           style={{background:"radial-gradient(50% 50% at 30% 50%, color-mix(in oklab, var(--neon-blue) 12%, transparent), transparent 70%), radial-gradient(50% 50% at 80% 20%, color-mix(in oklab, var(--neon-purple) 12%, transparent), transparent 70%)"}} />

      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHeader tag="ESTABLISH_LINK" title={<>Let's <span className="text-gradient">connect</span></>} subtitle="Open to internships, collaborations, and full-time roles in AI, full-stack, and navigation systems." />

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          <Reveal>
            <div className="glass-strong rounded-2xl p-7 space-y-4">
              <Info icon={Mail} label="Email" value="ksreekanthreddy333@gmail.com" href="mailto:ksreekanthreddy333@gmail.com" />
              <Info icon={Phone} label="Phone" value="+91 7416433398" href="tel:+917416433398" />
              <Info icon={MapPin} label="Location" value="Dehradun, India" />

              <div className="pt-2 border-t border-border/60">
                <div className="font-mono text-[10px] tracking-widest text-muted-foreground mb-3">SOCIAL_NETWORKS</div>
                <div className="flex gap-2">
                  <Social href="https://github.com/sreekanth402" icon={Github} label="GitHub" />
                  <Social href="https://www.linkedin.com/in/k-sreekanth-reddy-6a480b288" icon={Linkedin} label="LinkedIn" />
                  <Social href="https://leetcode.com/u/arjunreddykummetha/" icon={Code2} label="LeetCode" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={submit} className="glass-strong rounded-2xl p-7 space-y-4">
              <Field label="Name">
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  className="w-full bg-transparent rounded-lg border border-border px-4 py-3 text-sm outline-none focus:border-[var(--neon-cyan)] transition-colors"
                  placeholder="Your name"
                />
              </Field>
              <Field label="Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  className="w-full bg-transparent rounded-lg border border-border px-4 py-3 text-sm outline-none focus:border-[var(--neon-cyan)] transition-colors"
                  placeholder="you@example.com"
                />
              </Field>
              <Field label="Message">
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={1000}
                  rows={5}
                  className="w-full bg-transparent rounded-lg border border-border px-4 py-3 text-sm outline-none focus:border-[var(--neon-cyan)] transition-colors resize-none"
                  placeholder="Tell me about your project, role, or idea…"
                />
              </Field>
              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm neon-border animate-pulse-glow disabled:opacity-60"
                style={{background:"linear-gradient(120deg, color-mix(in oklab, var(--neon-blue) 25%, transparent), color-mix(in oklab, var(--neon-purple) 25%, transparent))"}}
              >
                {sending ? "Transmitting…" : (<>Send Message <Send className="h-4 w-4" /></>)}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{label.toUpperCase()}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Info({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center gap-4 group">
      <div className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
           style={{background:"color-mix(in oklab, var(--neon-cyan) 18%, transparent)", color:"var(--neon-cyan)"}}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="font-mono text-[10px] tracking-widest text-muted-foreground">{label.toUpperCase()}</div>
        <div className="font-medium text-sm truncate group-hover:text-[var(--neon-cyan)] transition-colors">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function Social({ href, icon: Icon, label }: { href: string; icon: typeof Github; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
       className="glass h-10 w-10 rounded-full flex items-center justify-center hover:neon-border transition-all">
      <Icon className="h-4 w-4" />
    </a>
  );
}
