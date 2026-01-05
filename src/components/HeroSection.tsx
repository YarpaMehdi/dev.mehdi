import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowDown, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleField } from "./ParticleField";
import { MorphingSVG } from "./MorphingSVG";

export const HeroSection = () => {
  const [isReady, setIsReady] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady || !contentRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Animate subtitle
      tl.fromTo(
        ".hero-subtitle",
        { y: 30, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
      );

      // Animate title with stagger per word
      tl.fromTo(
        ".title-word",
        { y: 80, opacity: 0, rotateX: -45 },
        { 
          y: 0, 
          opacity: 1, 
          rotateX: 0,
          duration: 1, 
          stagger: 0.15, 
          ease: "back.out(1.7)" 
        },
        "-=0.4"
      );

      // Animate tagline
      tl.fromTo(
        ".hero-tagline",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );

      // Animate buttons
      tl.fromTo(
        ".hero-buttons",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      );

      // Animate scroll indicator
      tl.fromTo(
        ".scroll-indicator",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.2"
      );

      // Floating animation for decorative elements
      gsap.to(".hero-decor", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [isReady]);

  // Custom cursor follower
  useEffect(() => {
    if (!cursorRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden pt-16"
    >
      {/* Cursor follower glow */}
      <div
        ref={cursorRef}
        className="fixed w-[300px] h-[300px] rounded-full pointer-events-none z-0 hidden md:block"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Particle field background */}
      <ParticleField />

      {/* Morphing SVG blob */}
      <MorphingSVG />

      {/* Animated geometric decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="hero-decor absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="hero-decor absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" style={{ animationDelay: "-2s" }} />
        
        {/* SVG decorations */}
        <svg className="hero-decor absolute top-[20%] left-[8%] w-24 h-24 text-primary/20" viewBox="0 0 100 100">
          <polygon points="50,10 90,90 10,90" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        
        <svg className="hero-decor absolute top-[30%] right-[10%] w-16 h-16 text-primary/15" viewBox="0 0 100 100">
          <rect x="15" y="15" width="70" height="70" fill="none" stroke="currentColor" strokeWidth="1.5" rx="10" />
        </svg>
        
        <svg className="hero-decor absolute bottom-[25%] left-[12%] w-20 h-20 text-primary/15" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
        </svg>
        
        <svg className="hero-decor absolute top-[55%] right-[15%] w-14 h-14 text-primary/20" viewBox="0 0 100 100">
          <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        {/* Code symbols */}
        <div className="hero-decor absolute top-[45%] left-[5%] text-4xl font-mono text-primary/10 select-none">
          {"</>"}
        </div>
        
        <div className="hero-decor absolute bottom-[35%] right-[5%] text-3xl font-mono text-primary/8 select-none">
          {"{ }"}
        </div>

        {/* Dotted lines */}
        <svg className="absolute top-0 left-0 w-full h-full opacity-[0.03]" preserveAspectRatio="none">
          <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="hsl(var(--primary))" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div ref={contentRef} className="container mx-auto px-4 text-center relative z-10">
        <p className="hero-subtitle text-primary font-medium mb-4 tracking-wider uppercase text-sm opacity-0">
          Senior Front-End & WordPress Developer
        </p>

        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          style={{ perspective: "1000px" }}
        >
          <span className="title-word inline-block text-foreground opacity-0">Mehdi</span>{" "}
          <span className="title-word inline-block text-gradient opacity-0">Ali</span>
        </h1>

        <p className="hero-tagline text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0">
          Building high-performance, scalable, and SEO-optimized web experiences.
        </p>

        <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center opacity-0">
          <Button
            variant="hero"
            size="xl"
            onClick={() => scrollToSection("#projects")}
            className="group"
          >
            <span className="relative z-10 flex items-center">
              View Projects
              <ExternalLink className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
          </Button>
          <Button
            variant="heroOutline"
            size="xl"
            onClick={() => scrollToSection("#contact")}
            className="group"
          >
            <span className="relative z-10">Contact Me</span>
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator text-center mt-16 flex justify-center">
          <button
            onClick={() => scrollToSection("#about")}
            className="text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-2"
            aria-label="Scroll to about section"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-5 h-8 border-2 border-current rounded-full flex items-start justify-center p-1">
              <div className="w-1 h-2 bg-current rounded-full animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
