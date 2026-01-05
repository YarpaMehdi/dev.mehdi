import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "AI Netherlands",
    description:
      "AI-powered platform showcasing cutting-edge artificial intelligence solutions and services in the Netherlands.",
    url: "https://ai-netherlands.nl/",
    tags: ["AI", "Web Development", "Modern Design"],
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    title: "Mish Mish Tyres",
    description:
      "E-commerce platform for tyre sales in Australia with seamless shopping experience and product catalog.",
    url: "https://mishmishtyres.com.au/",
    tags: ["E-commerce", "WordPress", "WooCommerce"],
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "BL Arabi",
    description:
      "Multi-language website delivering Arabic content with a clean, user-friendly interface.",
    url: "https://bl3arabi.com/",
    tags: ["Multilingual", "WordPress", "Content Platform"],
    gradient: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "Luxury B & C",
    description:
      "Luxury brand website showcasing premium products and services with elegant design aesthetics.",
    url: "https://luxurybandc.com.au/",
    tags: ["Luxury", "WordPress", "Premium Design"],
    gradient: "from-rose-500/20 to-pink-500/20",
  },
];

export const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        ".projects-header",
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

      // Cards animation with horizontal slide
      const cards = cardsRef.current?.children;
      if (cards) {
        Array.from(cards).forEach((card, index) => {
          const direction = index % 2 === 0 ? -100 : 100;
          
          gsap.fromTo(
            card,
            { 
              x: direction, 
              opacity: 0,
              scale: 0.9,
            },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }

      // Parallax effect on scroll
      gsap.utils.toArray(".project-card").forEach((card: any) => {
        gsap.to(card.querySelector(".project-bg"), {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                          linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="projects-header text-center mb-16">
          <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card group relative bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
            >
              {/* Background gradient */}
              <div className={`project-bg absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden opacity-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="100" cy="0" r="80" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5" />
                  <circle cx="100" cy="0" r="60" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5" />
                  <circle cx="100" cy="0" r="40" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5" />
                </svg>
              </div>

              <div className="relative z-10 p-8">
                {/* Project number */}
                <div className="absolute top-8 right-8 text-5xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors select-none">
                  0{index + 1}
                </div>

                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed max-w-md">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-secondary/50 text-secondary-foreground rounded-full border border-border/50 group-hover:border-primary/30 group-hover:bg-primary/10 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <Button
                  variant="heroOutline"
                  size="default"
                  asChild
                  className="group/btn"
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Live
                    <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </Button>
              </div>

              {/* Hover line effect */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary/80 to-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
