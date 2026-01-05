import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export const AnimatedBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const shapes = containerRef.current.querySelectorAll('.floating-shape');
    const lines = containerRef.current.querySelectorAll('.grid-line');

    // Floating shapes animation
    shapes.forEach((shape, index) => {
      gsap.to(shape, {
        y: "random(-30, 30)",
        x: "random(-20, 20)",
        rotation: "random(-15, 15)",
        duration: "random(4, 8)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.2,
      });
    });

    // Grid lines pulse animation
    lines.forEach((line, index) => {
      gsap.to(line, {
        opacity: 0.15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.1,
      });
    });

    return () => {
      gsap.killTweensOf(shapes);
      gsap.killTweensOf(lines);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: "-3s" }} />
      
      {/* Floating geometric shapes */}
      <svg className="floating-shape absolute top-[15%] left-[10%] w-16 h-16 text-primary/20" viewBox="0 0 100 100">
        <polygon points="50,10 90,90 10,90" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      
      <svg className="floating-shape absolute top-[25%] right-[15%] w-12 h-12 text-primary/15" viewBox="0 0 100 100">
        <rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="2" rx="8" />
      </svg>
      
      <svg className="floating-shape absolute bottom-[30%] left-[5%] w-20 h-20 text-primary/10" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      
      <svg className="floating-shape absolute top-[60%] right-[8%] w-14 h-14 text-primary/15" viewBox="0 0 100 100">
        <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>

      <svg className="floating-shape absolute bottom-[20%] right-[25%] w-10 h-10 text-primary/20" viewBox="0 0 100 100">
        <polygon points="50,10 90,90 10,90" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>

      {/* Animated code brackets */}
      <div className="floating-shape absolute top-[40%] left-[20%] text-5xl font-mono text-primary/10 select-none">
        {"</>"}
      </div>
      
      <div className="floating-shape absolute bottom-[40%] right-[20%] text-4xl font-mono text-primary/8 select-none">
        {"{ }"}
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                          linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Horizontal accent lines */}
      <div className="grid-line absolute top-[20%] left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0" />
      <div className="grid-line absolute top-[50%] left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent opacity-0" />
      <div className="grid-line absolute top-[80%] left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0" />
    </div>
  );
};
