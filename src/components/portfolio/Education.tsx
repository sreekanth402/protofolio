import { GraduationCap, Award, Plus } from "lucide-react";
import { Reveal, SectionHeader } from "./Section";

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-10">
        <div>
          <SectionHeader tag="EDUCATION" title={<>Academic <span className="text-gradient">trajectory</span></>} />
          <Reveal>
            <div className="glass-strong rounded-2xl p-7 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full opacity-30"
                   style={{background:"radial-gradient(circle, var(--neon-purple), transparent 70%)"}} />
              <div className="flex items-start gap-4 relative">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center shrink-0"
                     style={{background:"color-mix(in oklab, var(--neon-cyan) 18%, transparent)", color:"var(--neon-cyan)"}}>
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-widest text-muted-foreground">DEGREE</div>
                  <h3 className="font-display font-bold text-xl mt-1">Bachelor of Technology (B.Tech)</h3>
                  <div className="text-sm text-muted-foreground mt-1">Specialization: Computer Science Engineering</div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <Cell label="CGPA" value="8.0 / 10" />
                    <Cell label="Graduation" value="2027" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          <SectionHeader tag="CERTIFICATIONS" title={<>Verified <span className="text-gradient">credentials</span></>} />
          <div className="grid sm:grid-cols-2 gap-4">
            <Reveal>
              <div className="glass-strong rounded-2xl p-5 h-full hover:neon-border transition-all">
                <Award className="h-6 w-6 mb-3" style={{color:"var(--neon-cyan)"}} />
                <div className="font-display font-bold">Udemy Professional Courses</div>
                <div className="text-xs text-muted-foreground mt-1">Full Stack · Java · Spring Boot · AI</div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="glass rounded-2xl p-5 h-full border-dashed flex flex-col items-center justify-center text-center" style={{borderStyle:"dashed"}}>
                <Plus className="h-6 w-6 mb-2 text-muted-foreground" />
                <div className="text-xs text-muted-foreground">More certifications coming soon</div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="font-mono text-[10px] tracking-widest text-muted-foreground">{label}</div>
      <div className="font-display font-bold text-lg text-gradient mt-1">{value}</div>
    </div>
  );
}
