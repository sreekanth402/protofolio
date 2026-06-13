import { useEffect, useRef } from "react";

// Animated canvas: particle network + drifting drones + scan line
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const N = 70;
    const particles = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.4,
    }));

    const drones = Array.from({ length: 4 }, (_, i) => ({
      x: Math.random() * w,
      y: 80 + i * 90,
      vx: 0.6 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
    }));

    const tick = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // particles
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      // connections
      ctx.lineWidth = 1;
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130) {
            const alpha = 1 - Math.sqrt(d2) / 130;
            ctx.strokeStyle = `rgba(120, 220, 255, ${alpha * 0.18})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = "rgba(140,230,255,0.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // drones
      for (const d of drones) {
        d.x += d.vx;
        if (d.x > w + 40) d.x = -40;
        const y = d.y + Math.sin(t * 0.002 + d.phase) * 8;
        // trail
        const grad = ctx.createLinearGradient(d.x - 60, y, d.x, y);
        grad.addColorStop(0, "rgba(120,200,255,0)");
        grad.addColorStop(1, "rgba(120,200,255,0.6)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(d.x - 60, y);
        ctx.lineTo(d.x, y);
        ctx.stroke();
        // body
        ctx.fillStyle = "rgba(180,240,255,0.95)";
        ctx.beginPath();
        ctx.arc(d.x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        // glow
        const g2 = ctx.createRadialGradient(d.x, y, 0, d.x, y, 12);
        g2.addColorStop(0, "rgba(140,230,255,0.45)");
        g2.addColorStop(1, "rgba(140,230,255,0)");
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(d.x, y, 12, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg animate-grid-move opacity-60" />
      <div className="absolute inset-0 radial-glow" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* scan line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-70 animate-scan" />
      {/* corner brackets */}
      {[
        "top-6 left-6 border-t border-l",
        "top-6 right-6 border-t border-r",
        "bottom-6 left-6 border-b border-l",
        "bottom-6 right-6 border-b border-r",
      ].map((c, i) => (
        <div key={i} className={`absolute h-8 w-8 ${c}`} style={{ borderColor: "var(--neon-cyan)" }} />
      ))}
    </div>
  );
}
