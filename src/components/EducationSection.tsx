import { GraduationCap, BadgeCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import GlowCard from "./GlowCard";

const education = [
  { degree: "B.Tech ECE", college: "GIET Engineering College", year: "2024 – 2027", score: null },
  { degree: "Diploma ECE", college: "Sai Ganapathi Polytechnic College", year: "2021 – 2024", score: "78%" },
];

const certifications = [
  { name: "Python for Data Science", issuer: "IBM", year: "2025" },
  { name: "Introduction to Generative AI", issuer: "Google Cloud", year: "2025" },
  { name: "Data Analytics Foundations", issuer: "LinkedIn Learning", year: null },
  { name: "30 Days MasterClass in Data Analytics", issuer: "NoviTech R&D", year: null },
  { name: "AI & Data Analytics Virtual Internship", issuer: "Edunet Foundation", year: "2025" },
  { name: "NumPy Programming Mastery", issuer: "Udemy", year: null },
];

const achievements = [
  { icon: "🏆", title: "1st Place — Ideathon Competition", desc: "Innovative engineering solution design" },
  { icon: "⚡", title: "Hackathon Participant", desc: "Built functional prototypes in team" },
];

const EducationSection = () => {
  return (
    <section id="education" className="scroll-mt-28 sm:scroll-mt-32 py-20 md:py-28 px-4 sm:px-6 bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        {/* Education */}
        <div className="mb-16 md:mb-20">
          <ScrollReveal>
            <p className="font-mono text-secondary text-sm tracking-widest uppercase mb-3 inline-flex items-center gap-2">
              <GraduationCap size={14} />
              Education
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight mb-10 md:mb-12">
              Academic <span className="text-gradient text-gradient-animate">background</span>
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {education.map((edu, i) => (
              <ScrollReveal key={i} delay={i * 150} direction="up">
                <GlowCard className="glow-card-hover h-full group">
                  <div className="glass rounded-xl p-6 h-full transition-all duration-300 group-hover:-translate-y-1">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <GraduationCap size={22} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg text-foreground">{edu.degree}</h3>
                        <p className="text-sm text-muted-foreground mb-1">{edu.college}</p>
                        <p className="font-mono text-xs text-secondary">{edu.year}</p>
                        {edu.score && <p className="text-xs text-muted-foreground mt-1">Score: {edu.score}</p>}
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16 md:mb-20">
          <ScrollReveal>
            <p className="font-mono text-secondary text-sm tracking-widest uppercase mb-3 inline-flex items-center gap-2">
              <BadgeCheck size={14} />
              Certifications
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.04] tracking-tight mb-8 md:mb-10">
              Verified <span className="text-gradient text-gradient-animate">credentials</span>
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {certifications.map((cert, i) => (
              <ScrollReveal key={i} delay={i * 80} direction="scale">
                <GlowCard className="glow-card-hover h-full group">
                  <div className="glass rounded-lg p-4 flex items-start gap-3 h-full transition-all duration-300 group-hover:-translate-y-1">
                    <BadgeCheck size={18} className="text-secondary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{cert.name}</p>
                      <p className="text-xs text-muted-foreground">{cert.issuer} {cert.year && `(${cert.year})`}</p>
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <ScrollReveal>
            <p className="font-mono text-secondary text-sm tracking-widest uppercase mb-3">Achievements</p>
            <h2 className="font-display font-extrabold text-3xl tracking-tight mb-10">
              Notable <span className="text-gradient">wins</span>
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {achievements.map((a, i) => (
              <ScrollReveal key={i} delay={i * 150} direction="up">
                <GlowCard className="glow-card-hover h-full group">
                  <div className="glass rounded-xl p-6 flex items-start gap-4 h-full transition-all duration-300 group-hover:-translate-y-1">
                    <span className="text-3xl">{a.icon}</span>
                    <div>
                      <h3 className="font-display font-bold text-foreground">{a.title}</h3>
                      <p className="text-sm text-muted-foreground">{a.desc}</p>
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
