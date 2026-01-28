import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
   {
    company: "Trickleup",
    role: "Senior Web Developer",
    period: "",
    current: true,
  },
  {
    company: "Hybrid MediaWorks",
    role: "Senior Web Developer",
    period: "",
    current: false,
  },
  {
    company: "Koderlabs",
    role: "Front-End Developer",
    period: "",
    current: false,
  },
  {
    company: "InovioTech",
    role: "Executive WordPress Developer",
    period: "",
    current: false,
  },
  {
    company: "WamzTech",
    role: "WordPress Developer",
    period: "",
    current: false,
  },
  {
    company: "Contour Software",
    role: "MERN Stack Intern",
    period: "",
    current: false,
  },
];

export const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = itemsRef.current?.children;
      if (items) {
        gsap.fromTo(
          items,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-32 bg-muted/30"
    >
      <div className="container mx-auto px-4">
        <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm text-center">
          Career
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16">
          Work <span className="text-gradient">Experience</span>
        </h2>

        <div ref={itemsRef} className="max-w-3xl mx-auto space-y-0">
          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className="relative pl-8 pb-12 last:pb-0"
            >
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-[11px] top-6 w-0.5 h-full bg-border" />
              )}

              {/* Timeline dot */}
              <div
                className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  exp.current
                    ? "bg-primary border-primary"
                    : "bg-background border-border"
                }`}
              >
                <Briefcase
                  className={`h-3 w-3 ${
                    exp.current ? "text-primary-foreground" : "text-muted-foreground"
                  }`}
                />
              </div>

              <div className="bg-card border border-border rounded-xl p-6 ml-4 shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-foreground">
                    {exp.company}
                  </h3>
                  {exp.period && (
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground">{exp.role}</p>
                {exp.current && (
                  <span className="inline-block mt-3 px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                    Current Position
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
