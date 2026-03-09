import { ArrowUpRight, BarChart3, FolderKanban, Leaf, ShoppingCart, Heart, Building2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import GlowCard from "./GlowCard";

const projects = [
  { title: "E-Commerce ETL Pipeline", tech: ["Python", "PySpark", "SQL", "MySQL", "Pandas"], description: "End-to-end ETL pipeline ingesting 20,000+ records from CSV into MySQL with star schema design.", icon: ShoppingCart },
  { title: "Smart Crop Advisor System", tech: ["Python", "Pandas", "SQL"], description: "Crop recommendation system processing 1,000+ agricultural records with 15% improved prediction accuracy.", icon: Leaf },
  { title: "Netflix EDA", tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"], description: "Cleaned 8,000+ records, uncovered genre trends and country-wise content production patterns.", icon: BarChart3 },
  { title: "Sales Performance Dashboard", tech: ["Power BI", "DAX", "Power Query", "Excel"], description: "Analyzed 5,000+ sales records with interactive dashboards tracking revenue and regional KPIs.", icon: BarChart3 },
  { title: "Blood Donation Camp System", tech: ["Python", "MySQL"], description: "Relational DB managing 500+ donor records, reduced data entry errors by 25%.", icon: Heart },
  { title: "Bank Management System", tech: ["Python", "OOP"], description: "6+ banking functions including transactions and account management.", icon: Building2 },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-mt-28 sm:scroll-mt-32 py-20 md:py-28 px-4 sm:px-6 bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <p className="font-mono text-secondary text-sm tracking-widest uppercase mb-3 inline-flex items-center gap-2">
            <FolderKanban size={14} />
            Projects
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight mb-14 md:mb-16">
            What I've <span className="text-gradient text-gradient-animate">built</span>
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <ScrollReveal key={i} delay={i * 100} direction="scale">
                <GlowCard className="glow-card-hover h-full group">
                  <div className="glass rounded-xl p-6 flex flex-col h-full transition-all duration-300 group-hover:-translate-y-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon size={22} className="text-primary" />
                      </div>
                      <ArrowUpRight size={18} className="text-muted-foreground hover:text-secondary hover:translate-x-1 hover:-translate-y-1 transition-all" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
