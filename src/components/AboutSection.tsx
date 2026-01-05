import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedCounter } from "./AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

export const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main content animation
      gsap.fromTo(
        ".about-title",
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

      // Card reveal animation with clip-path
      gsap.fromTo(
        ".about-card",
        { 
          clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
          opacity: 0 
        },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
          opacity: 1,
          duration: 1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Paragraph reveal
      gsap.fromTo(
        ".about-text",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-card",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Stats animation
      gsap.fromTo(
        ".stat-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div ref={contentRef} className="max-w-4xl mx-auto">
          <div className="about-title text-center mb-12">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Crafting Digital{" "}
              <span className="text-gradient">Experiences</span>
            </h2>
          </div>

          <div className="about-card bg-card border border-border rounded-2xl p-8 md:p-12 shadow-card relative overflow-hidden">
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/10 rotate-45" />
            </div>

            <p className="about-text text-lg md:text-xl text-muted-foreground leading-relaxed">
              Passionate Front-End and WordPress Developer with over{" "}
              <span className="text-primary font-semibold">4+ years</span> of
              experience. Proficient in{" "}
              <span className="text-foreground font-medium">
                JavaScript, React.js, Next.js, Vue.js, and TypeScript
              </span>{" "}
              for building dynamic, high-performance web applications.
            </p>
            <p className="about-text text-lg md:text-xl text-muted-foreground leading-relaxed mt-6">
              Skilled in transforming design mockups into responsive,
              SEO-optimized, and secure WordPress websites. Experienced in
              working with agile teams and delivering high-quality projects on
              time.
            </p>

            <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-muted-foreground">
                  Available for freelance
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-muted-foreground">
                  Based in Pakistan
                </span>
              </div>
            </div>
          </div>

          {/* Stats section */}
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
            <div className="stat-item text-center p-6 bg-card/50 rounded-xl border border-border/50">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <AnimatedCounter end={4} suffix="+" />
              </div>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div className="stat-item text-center p-6 bg-card/50 rounded-xl border border-border/50">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <AnimatedCounter end={50} suffix="+" />
              </div>
              <p className="text-sm text-muted-foreground">Projects Completed</p>
            </div>
            {/* <div className="stat-item text-center p-6 bg-card/50 rounded-xl border border-border/50">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <AnimatedCounter end={30} suffix="+" />
              </div>
              <p className="text-sm text-muted-foreground">Happy Clients</p>
            </div> */}
            <div className="stat-item text-center p-6 bg-card/50 rounded-xl border border-border/50">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <AnimatedCounter end={10} suffix="+" />
              </div>
              <p className="text-sm text-muted-foreground">Technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
