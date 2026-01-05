import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export const MorphingSVG = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<SVGSVGElement>(null);

  const shapes = {
    blob1: "M440.5,320.5Q418,391,355.5,442.5Q293,494,226,450.5Q159,407,99.5,339Q40,271,64.5,200.5Q89,130,152.5,86Q216,42,292,35.5Q368,29,416.5,94.5Q465,160,462.5,240.5Q460,321,440.5,320.5Z",
    blob2: "M423.5,312.5Q402,375,350.5,423.5Q299,472,226.5,456Q154,440,103,374.5Q52,309,47,235.5Q42,162,98,99Q154,36,232.5,35.5Q311,35,364.5,85Q418,135,432.5,192.5Q447,250,423.5,312.5Z",
    blob3: "M406.5,306.5Q388,363,340,407Q292,451,222.5,448Q153,445,107,381.5Q61,318,57,244Q53,170,107,112Q161,54,238.5,42Q316,30,369,87Q422,144,421.5,197Q421,250,406.5,306.5Z",
  };

  useEffect(() => {
    if (!pathRef.current || !containerRef.current) return;

    // Morphing animation
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    
    tl.to(pathRef.current, {
      attr: { d: shapes.blob2 },
      duration: 4,
      ease: "sine.inOut",
    })
    .to(pathRef.current, {
      attr: { d: shapes.blob3 },
      duration: 4,
      ease: "sine.inOut",
    })
    .to(pathRef.current, {
      attr: { d: shapes.blob1 },
      duration: 4,
      ease: "sine.inOut",
    });

    // Rotation animation
    gsap.to(containerRef.current, {
      rotation: 360,
      duration: 60,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });

    return () => {
      tl.kill();
      gsap.killTweensOf(containerRef.current);
    };
  }, []);

  return (
    <svg
      ref={containerRef}
      className="absolute -right-[200px] top-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03]"
      viewBox="0 0 500 500"
    >
      <defs>
        <linearGradient id="morphGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--primary) / 0.5)" />
        </linearGradient>
      </defs>
      <path
        ref={pathRef}
        d={shapes.blob1}
        fill="url(#morphGradient)"
      />
    </svg>
  );
};
