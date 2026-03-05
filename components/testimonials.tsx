"use client";

import { useEffect, useRef } from "react";
import { Quote, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "Our SAP implementation had been cursed for three years. The Hogwarts team had it running smoothly in six months. I'm still not convinced they didn't use actual magic.",
    author: "Director of IT",
    company: "Gringotts Financial Services",
  },
  {
    quote:
      "They turned our chaotic procurement process into something remarkably elegant. The ROI was visible within the first quarter.",
    author: "CFO",
    company: "Nimbus Racing Broom Company",
  },
  {
    quote:
      "I've worked with dozens of SAP consultants. None have matched this team's combination of technical depth and creative problem-solving. Plus, their documentation is genuinely readable.",
    author: "VP Operations",
    company: "Daily Prophet Media Group",
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      
      {/* Decorative Stars */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-primary rounded-full animate-twinkle" />
      <div className="absolute top-40 right-32 w-1.5 h-1.5 bg-primary/60 rounded-full animate-twinkle" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-primary/40 rounded-full animate-twinkle" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <Sparkles className="w-5 h-5 text-primary" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <h2 className="animate-on-scroll opacity-0 font-sans text-3xl md:text-5xl font-medium tracking-tight" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">What Our</span>
            <br />
            <span className="text-gradient-gold">Clients Say</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.company}
              className={cn(
                "animate-on-scroll opacity-0 relative group",
                index === 0 && "md:translate-y-8"
              )}
              style={{ animationDelay: `${0.2 + index * 0.15}s` }}
            >
              <div className="relative h-full p-8 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/40 transition-all duration-500">
                {/* Quote Icon */}
                <div className="absolute -top-4 left-8">
                  <div className="p-2 bg-primary rounded-lg glow-gold-subtle">
                    <Quote className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>

                {/* Quote Text */}
                <blockquote className="font-serif text-foreground/90 leading-relaxed mb-6 pt-4">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="border-t border-border/50 pt-4">
                  <p className="font-sans text-sm font-medium text-primary">
                    {testimonial.author}
                  </p>
                  <p className="font-serif text-sm text-muted-foreground">
                    {testimonial.company}
                  </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 right-0 w-24 h-24 overflow-hidden rounded-br-2xl opacity-20 group-hover:opacity-40 transition-opacity">
                  <div className="absolute bottom-4 right-4 w-16 h-16 border-b border-r border-primary/30" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
