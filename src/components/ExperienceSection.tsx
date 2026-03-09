import { Briefcase, Calendar, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import GlowCard from "./GlowCard";

const experiences = [
  {
    role: "SDE Intern", company: "Bluestock Fintech", duration: "Nov 2025 – Dec 2025", type: "Remote",
    highlights: ["Built 3+ backend modules in Python & SQL", "Fixed 15+ bugs, achieving 20% stability boost", "Optimized SQL queries at scale", "Collaborated in 4-member team across full SDLC"],
  },
  {
    role: "Python Developer Intern", company: "Elevate Labs", duration: "May 2025 – Jul 2025", type: "Remote",
    highlights: ["Automated 5+ workflows, saving 30% time", "Applied OOP principles for modular code", "Built reusable data processing scripts"],
  },
  {
    role: "AI & Data Analytics Intern", company: "Edunet Foundation", duration: "Jun 2025 – Jul 2025", type: "Remote",
    highlights: ["Cleaned 10,000+ records with Pandas", "Performed EDA for trends & business insights", "Prepared datasets for business intelligence"],
  },
  {
    role: "Software Intern", company: "Hypstuma", duration: "May 2025 – Jul 2025", type: "Remote",
    highlights: ["Debugged 10+ software features", "Improved issue resolution by 15%"],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="scroll-mt-28 sm:scroll-mt-32 py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="font-mono text-secondary text-sm tracking-widest uppercase mb-3 inline-flex items-center gap-2">
            <Briefcase size={14} />
            Experience
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight mb-14 md:mb-16">
            Where I've <span className="text-gradient text-gradient-animate">worked</span>
          </h2>
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-[2px] line-glow opacity-30 hidden md:block" />
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 120} direction={i % 2 === 0 ? "left" : "right"}>
                <div className="flex gap-4 sm:gap-6 group">
                  <div className="hidden md:flex flex-col items-center pt-1.5">
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:glow-purple transition-all duration-500">
                      <Briefcase size={16} className="text-primary" />
                    </div>
                  </div>
                  <GlowCard className="flex-1 glow-card-hover">
                    <div className="glass rounded-xl p-6 transition-all duration-300 group-hover:-translate-y-1">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <h3 className="font-display font-bold text-lg text-foreground">{exp.role}</h3>
                          <p className="text-primary font-medium text-sm">{exp.company}</p>
                        </div>
                        <div className="flex items-center gap-3 sm:gap-4 text-xs text-muted-foreground font-mono w-full sm:w-auto">
                          <span className="flex items-center gap-1"><Calendar size={12} /> {exp.duration}</span>
                          <span className="flex items-center gap-1"><MapPin size={12} /> {exp.type}</span>
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-secondary mt-1.5 text-[6px]">●</span>{h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </GlowCard>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
