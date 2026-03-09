import ScrollReveal from "./ScrollReveal";
import GlowCard from "./GlowCard";
import { BarChart3, BrainCircuit, Braces, Code2, Cpu, Database, Workflow, type LucideIcon } from "lucide-react";

const skillCategories = [
  { title: "Languages", skills: ["Python", "SQL", "JavaScript"], color: "primary" as const, icon: Code2 as LucideIcon },
  { title: "Data Engineering", skills: ["ETL Pipelines", "PySpark", "Star Schema", "Batch Processing", "Data Validation"], color: "secondary" as const, icon: Workflow as LucideIcon },
  { title: "Databases", skills: ["MySQL", "Query Optimization", "Indexing", "SQL Joins", "Window Functions"], color: "primary" as const, icon: Database as LucideIcon },
  { title: "Libraries", skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Git", "GitHub"], color: "secondary" as const, icon: Braces as LucideIcon },
  { title: "Analytics & BI", skills: ["Power BI", "DAX", "Power Query", "Excel", "EDA"], color: "primary" as const, icon: BarChart3 as LucideIcon },
  { title: "CS Core", skills: ["DSA", "OOP", "SDLC", "Debugging", "Testing"], color: "secondary" as const, icon: Cpu as LucideIcon },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="scroll-mt-28 sm:scroll-mt-32 py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <p className="font-mono text-secondary text-sm tracking-widest uppercase mb-3 inline-flex items-center gap-2">
            <BrainCircuit size={14} />
            Skills
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight mb-14 md:mb-16">
            Skills & <span className="text-gradient text-gradient-animate">Technologies</span>
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((cat, i) => (
            <ScrollReveal key={i} delay={i * 100} direction="up">
              <GlowCard className="glow-card-hover h-full group">
                <div className="glass rounded-xl p-6 h-full transition-all duration-300 group-hover:-translate-y-1">
                  <h3 className={`font-display font-bold text-sm tracking-wide uppercase mb-4 inline-flex items-center gap-2 ${cat.color === "primary" ? "text-primary" : "text-secondary"}`}>
                    <cat.icon size={16} />
                    {cat.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="text-sm font-medium px-3 py-1.5 rounded-lg bg-muted text-foreground/80 hover:bg-primary/12 hover:text-primary hover:-translate-y-0.5 hover:scale-105 transition-all duration-300 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
