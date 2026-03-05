"use client";

import { useEffect, useRef } from "react";
import { Sparkles, Wand2 } from "lucide-react";

export function ServicesHero() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-card/50 via-background to-background" />
      
      {/* Decorative Stars */}
      <div className="absolute inset-0 stars opacity-30" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="animate-on-scroll opacity-0 inline-flex mb-8 relative">
            <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
              <Wand2 className="w-10 h-10 text-primary" />
            </div>
            <div className="absolute inset-0 blur-2xl bg-primary/30" />
          </div>

          {/* Badge */}
          <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-6" style={{ animationDelay: "0.1s" }}>
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase">Our Services</span>
            <Sparkles className="w-4 h-4 text-primary" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>

          {/* Headline */}
          <h1 className="animate-on-scroll opacity-0 font-sans text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6" style={{ animationDelay: "0.2s" }}>
            <span className="text-gradient-gold">Complete SAP Solutions</span>
            <br />
            <span className="text-foreground">for the Modern Enterprise</span>
          </h1>

          {/* Description */}
          <p className="animate-on-scroll opacity-0 font-serif text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto" style={{ animationDelay: "0.3s" }}>
            Comprehensive SAP services including implementation, optimization, custom development, and ongoing support. Discover how we can transform your enterprise.
          </p>

          {/* Scroll Indicator */}
          <div className="animate-on-scroll opacity-0 mt-16" style={{ animationDelay: "0.5s" }}>
            <div className="flex flex-col items-center gap-2">
              <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
              <Sparkles className="w-3 h-3 text-primary/50 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
