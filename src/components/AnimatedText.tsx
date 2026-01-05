import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  trigger?: boolean;
}

export const AnimatedText = ({
  text,
  className = "",
  as: Component = "span",
  delay = 0,
  trigger = false,
}: AnimatedTextProps) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chars = containerRef.current.querySelectorAll('.char');

    const animationConfig: gsap.TweenVars = {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: 0.6,
      stagger: 0.02,
      ease: "back.out(2)",
      delay,
    };

    if (trigger) {
      animationConfig.scrollTrigger = {
        trigger: containerRef.current,
        start: "top 85%",
        toggleActions: "play none none reverse",
      };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { y: 40, opacity: 0, rotateX: -90 },
        animationConfig
      );
    }, containerRef);

    return () => ctx.revert();
  }, [delay, trigger]);

  const words = text.split(" ");

  return (
    <Component ref={containerRef as any} className={`inline-block ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split("").map((char, charIndex) => (
            <span
              key={charIndex}
              className="char inline-block"
              style={{ perspective: "1000px" }}
            >
              {char}
            </span>
          ))}
          {wordIndex < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </Component>
  );
};
