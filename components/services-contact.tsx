"use client";

import { useEffect, useRef } from "react";
import { 
  Sparkles, 
  Wand2, 
  Mail, 
  Phone, 
  MapPin,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export function ServicesContact() {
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
                <span className="text-foreground">Begin Your</span>
                <br />
                <span className="text-gradient-gold">Project</span>
              </h2>

              {/* Description */}
              <p className="font-serif text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
                Every successful SAP project begins with a conversation. Tell us about your challenges, your timeline, your budget constraints, and your vision for success. We'll respond with honest assessment and a proposed path forward.
              </p>

              {/* Contact Info Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                {/* Owl Post */}
                <div className="p-6 rounded-2xl bg-background/50 border border-border/30 hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-center mb-3">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-sans text-xs tracking-[0.15em] text-muted-foreground uppercase mb-2">Owl Post</p>
                  <a 
                    href="mailto:responses@hogwarts-sap-consultancy.com"
                    className="font-serif text-sm text-foreground hover:text-primary transition-colors"
                  >
                    responses@hogwarts-sap-consultancy.com
                  </a>
                </div>

                {/* Floo Network */}
                <div className="p-6 rounded-2xl bg-background/50 border border-border/30 hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-center mb-3">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-sans text-xs tracking-[0.15em] text-muted-foreground uppercase mb-2">Floo Network</p>
                  <a 
                    href="tel:+442079460958"
                    className="font-serif text-sm text-foreground hover:text-primary transition-colors"
                  >
                    +44 (0) 20 7946 0958
                  </a>
                </div>

                {/* Muggle Telephone */}
                <div className="p-6 rounded-2xl bg-background/50 border border-border/30 hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-center mb-3">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-sans text-xs tracking-[0.15em] text-muted-foreground uppercase mb-2">Muggle Telephone</p>
                  <a 
                    href="tel:+442079460958"
                    className="font-serif text-sm text-foreground hover:text-primary transition-colors"
                  >
                    +44 (0) 20 7946 0958
                  </a>
                </div>
              </div>

              {/* Location Info */}
              <div className="flex items-start justify-center gap-3 mb-10">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <p className="font-serif text-sm text-muted-foreground leading-relaxed">
                    Our consulting chambers are located in London, with satellite offices in Edinburgh, Dublin, and Amsterdam. We serve clients globally and are comfortable working across time zones—our consultants have mastered the art of being in two places at once (metaphorically speaking, of course).
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="mailto:responses@hogwarts-sap-consultancy.com"
                  className="group px-10 py-4 bg-primary text-primary-foreground font-sans text-sm tracking-wide rounded-lg hover:bg-amber-400 transition-all glow-gold flex items-center gap-3"
                >
                  <Sparkles className="w-5 h-5" />
                  Start Your Project
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Tagline */}
              <p className="font-sans text-sm tracking-[0.15em] text-primary/70 mt-8 uppercase">
                Where wizarding wisdom meets enterprise solutions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
