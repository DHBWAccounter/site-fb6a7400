"use client";

import { useEffect, useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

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

    const elements = heroRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Stars Background */}
      <div className="absolute inset-0 stars opacity-60" />
      <div className="absolute inset-0 stars opacity-40" style={{ animationDelay: "2s", backgroundPosition: "100px 50px" }} />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative Top Element */}
          <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-8" style={{ animationDelay: "0.1s" }}>
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
            <Sparkles className="w-5 h-5 text-primary" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>

          {/* Main Headline */}
          <h1 className="animate-on-scroll opacity-0 font-sans text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-tight mb-6" style={{ animationDelay: "0.2s" }}>
            <span className="text-gradient-subtle">Where Ancient Wisdom</span>
            <br />
            <span className="text-gradient-gold">Meets Modern Enterprise</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-on-scroll opacity-0 font-serif text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8" style={{ animationDelay: "0.3s" }}>
            Welcome to Hogwarts SAP Consultancy, the only enterprise solutions firm where 'magic' isn't just a metaphor—it's our methodology. For over 900 years (or at least since SAP R/3), we've been transforming chaotic business processes into harmonious systems that would make even the most organized Headmaster proud.
          </p>

          {/* Secondary Description */}
          <p className="animate-on-scroll opacity-0 font-serif text-base text-muted-foreground/80 leading-relaxed max-w-2xl mx-auto mb-10" style={{ animationDelay: "0.4s" }}>
            Our team of certified SAP consultants brings together deep technical expertise and an almost supernatural ability to solve the unsolvable. Whether you're facing a Fiendishly Complex Migration or simply need someone to Wave a Wand at your workflow inefficiencies, we're here to help.
          </p>

          {/* CTA Buttons */}
          <div className="animate-on-scroll opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: "0.5s" }}>
            <Link
              href="/#contact"
              className="group px-8 py-4 bg-primary text-primary-foreground font-sans text-sm tracking-wide rounded-lg hover:bg-amber-400 transition-all glow-gold-subtle hover:glow-gold flex items-center gap-2"
            >
              Begin Your Transformation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 border border-border text-foreground font-sans text-sm tracking-wide rounded-lg hover:border-primary hover:text-primary transition-all decorative-border"
            >
              Explore Our Services
            </Link>
          </div>

          {/* Tagline */}
          <p className="animate-on-scroll opacity-0 font-sans text-sm tracking-[0.2em] text-primary/80 mt-12 uppercase" style={{ animationDelay: "0.6s" }}>
            We don't just implement software—we enchant your entire enterprise architecture
          </p>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
