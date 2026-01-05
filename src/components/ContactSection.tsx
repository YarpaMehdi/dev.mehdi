import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "yarpamehdi2000@gmail.com",
    href: "mailto:yarpamehdi2000@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "0319-2808882",
    href: "tel:+923192808882",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "YarpaMehdi",
    href: "https://github.com/YarpaMehdi",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Mehdi Ali",
    href: "https://linkedin.com/in/mehdi-ali-5568a8207",
  },
];

export const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-4">
        <div ref={contentRef} className="max-w-4xl mx-auto text-center">
          <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Let's Work <span className="text-gradient">Together</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((info) => (
              <a
                key={info.label}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <info.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <Button
            variant="hero"
            size="xl"
            asChild
          >
            <a href="mailto:yarpamehdi2000@gmail.com">
              Send Message
              <Send className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
