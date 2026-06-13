import { useEffect, useRef, useState, type ReactNode } from "react";

export function SectionHeader({ tag, title, subtitle }: { tag: string; title: ReactNode; subtitle?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="font-mono text-xs tracking-[0.3em] mb-3" style={{color:"var(--neon-cyan)"}}>// {tag}</div>
      <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
      <div className="mt-5 h-px w-32 bg-gradient-to-r from-[var(--neon-cyan)] to-transparent" />
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
