"use client";

import { useEffect, useRef } from "react";
import { Sparkles, BookOpen } from "lucide-react";

export function ServicesAbout() {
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
    <section ref={sectionRef} className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
              <BookOpen className="w-5 h-5 text-primary" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
            </div>
            <h2 className="animate-on-scroll opacity-0 font-sans text-3xl md:text-4xl font-medium tracking-tight" style={{ animationDelay: "0.1s" }}>
              <span className="text-foreground">Our Approach</span>
            </h2>
          </div>

          {/* Content Card */}
          <div className="animate-on-scroll opacity-0 relative p-8 md:p-12 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50 decorative-border" style={{ animationDelay: "0.2s" }}>
            {/* Decorative Corners */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary/20 rounded-tl-3xl" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary/20 rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary/20 rounded-bl-3xl" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/20 rounded-br-3xl" />

            <div className="space-y-6">
              <p className="font-serif text-lg text-muted-foreground leading-relaxed">
                Our service offerings span the full lifecycle of SAP engagement—from initial strategy and assessment through implementation, optimization, and ongoing managed services. We approach each engagement as a unique quest, with challenges to overcome and treasures to discover.
              </p>

              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

              <p className="font-serif text-lg text-muted-foreground leading-relaxed">
                Unlike other consultancies that apply the same template to every client, we take the time to understand your organization's unique character. Your business processes, culture, and goals inform every recommendation we make. No two implementations are identical, because no two organizations are identical.
              </p>

              {/* Decorative Element */}
              <div className="flex items-center justify-center pt-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary/50" />
                  <span className="font-sans text-xs tracking-[0.15em] text-primary/60 uppercase">Unique Solutions for Unique Organizations</span>
                  <Sparkles className="w-4 h-4 text-primary/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
