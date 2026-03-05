"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles, Wand2 } from "lucide-react";
import Link from "next/link";

export function CTA() {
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
    <section id="contact" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="animate-on-scroll opacity-0 relative p-10 md:p-16 rounded-3xl bg-card/80 backdrop-blur-md border border-border/50 decorative-border" style={{ animationDelay: "0.1s" }}>
            {/* Decorative Corners */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/30 rounded-tl-3xl" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/30 rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary/30 rounded-bl-3xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/30 rounded-br-3xl" />

            {/* Content */}
            <div className="text-center">
              {/* Icon */}
              <div className="inline-flex mb-8 relative">
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <Wand2 className="w-8 h-8 text-primary" />
                </div>
                <div className="absolute inset-0 blur-2xl bg-primary/30" />
              </div>

              {/* Headline */}
              <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight mb-6">
                <span className="text-foreground">Ready to Begin Your</span>
                <br />
                <span className="text-gradient-gold">Transformation Journey?</span>
              </h2>

              {/* Description */}
              <p className="font-serif text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
                Every great journey begins with a single step—or in our case, a consultation call. Whether you're embarking on your first SAP implementation or rescuing a project that's gone terribly wrong, we're prepared to guide you through.
              </p>

              <p className="font-serif text-base text-muted-foreground/80 leading-relaxed max-w-xl mx-auto mb-10">
                Our Sorting Hat of project scoping will place your needs into the right house of solutions. No project is too large, no legacy system too entrenched, no integration too impossible.
              </p>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="mailto:contact@hogwartssap.com"
                  className="group px-10 py-4 bg-primary text-primary-foreground font-sans text-sm tracking-wide rounded-lg hover:bg-amber-400 transition-all glow-gold flex items-center gap-3"
                >
                  <Sparkles className="w-5 h-5" />
                  Contact Us Today
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Tagline */}
              <p className="font-sans text-sm tracking-[0.15em] text-primary/70 mt-8 uppercase">
                Discover what happens when expertise meets enchantment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
