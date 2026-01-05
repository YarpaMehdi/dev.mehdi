import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Globe,
  Server,
  Wrench,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code2,
    color: "175 80% 50%",
    skills: [
      "HTML5, CSS3 / SCSS",
      "JavaScript (ES6+)",
      "React.js, Next.js, Vue.js",
      "TypeScript",
      "Redux, React Query",
      "Bootstrap, Tailwind CSS",
      "Material UI (MUI)",
    ],
  },
  {
    title: "WordPress & CMS",
    icon: Globe,
    color: "200 80% 50%",
    skills: [
      "Custom Theme & Plugin Development",
      "WooCommerce Customization",
      "Elementor, Gutenberg, Divi, WP Bakery",
      "Shopify",
      "Headless CMS",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "280 70% 55%",
    skills: [
      "Express.js",
      "Core PHP",
      "REST APIs",
      "MySQL, MongoDB",
      "OOP Concepts",
    ],
  },
  {
    title: "Tools & Testing",
    icon: Wrench,
    color: "45 90% 50%",
    skills: ["Git", "Cypress"],
  },
];

export const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        ".skills-header",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards stagger animation with 3D effect
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { 
            y: 100, 
            opacity: 0,
            rotateY: -15,
            transformPerspective: 1000,
          },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Skill items animation
      gsap.fromTo(
        ".skill-item",
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.03,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-32 bg-muted/30 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-20 left-10 w-40 h-40 text-primary/5" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10,5" />
        </svg>
        <svg className="absolute bottom-20 right-10 w-32 h-32 text-primary/5" viewBox="0 0 100 100">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="1" rx="15" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="skills-header text-center mb-16">
          <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">
            Expertise
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="skill-card bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-500 group relative overflow-hidden"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Gradient overlay on hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at top right, hsl(${category.color} / 0.1), transparent 70%)`,
                }}
              />

              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 relative z-10"
                style={{
                  background: `linear-gradient(135deg, hsl(${category.color} / 0.15), hsl(${category.color} / 0.05))`,
                }}
              >
                <category.icon 
                  className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: `hsl(${category.color})` }}
                />
              </div>
              
              <h3 className="text-lg font-bold mb-4 text-foreground relative z-10">
                {category.title}
              </h3>
              
              <ul className="space-y-2.5 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skill}
                    className="skill-item text-sm text-muted-foreground flex items-start gap-2 group/item"
                  >
                    <span 
                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 transition-all duration-300 group-hover/item:scale-150"
                      style={{ backgroundColor: `hsl(${category.color})` }}
                    />
                    <span className="group-hover/item:text-foreground transition-colors duration-300">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Card number */}
              <div className="absolute bottom-4 right-4 text-6xl font-bold text-primary/5 select-none">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
