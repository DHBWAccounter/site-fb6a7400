"use client";

import { useEffect, useRef } from "react";
import { 
  Sparkles, 
  Building2, 
  Factory, 
  ShoppingBag, 
  Heart, 
  Landmark
} from "lucide-react";
import { cn } from "@/lib/utils";

const industries = [
  {
    icon: Building2,
    name: "Financial Services",
    description: "Core banking, insurance, wealth management",
    accent: "from-amber-500/30 to-transparent",
  },
  {
    icon: Factory,
    name: "Manufacturing",
    description: "Discrete, process, and repetitive manufacturing",
    accent: "from-blue-500/30 to-transparent",
  },
  {
    icon: ShoppingBag,
    name: "Retail & Consumer Goods",
    description: "Omnichannel commerce, supply chain",
    accent: "from-rose-500/30 to-transparent",
  },
  {
    icon: Heart,
    name: "Healthcare & Life Sciences",
    description: "Compliance-heavy, patient-centric systems",
    accent: "from-emerald-500/30 to-transparent",
  },
  {
    icon: Landmark,
    name: "Public Sector",
    description: "Government and educational institutions",
    accent: "from-purple-500/30 to-transparent",
  },
];

export function IndustryExpertise() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <Sparkles className="w-5 h-5 text-primary" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <h2 className="animate-on-scroll opacity-0 font-sans text-3xl md:text-4xl font-medium tracking-tight mb-4" style={{ animationDelay: "0.1s" }}>
            <span className="text-gradient-gold">Industry</span>
            <span className="text-foreground"> Expertise</span>
          </h2>
          <p className="animate-on-scroll opacity-0 font-serif text-muted-foreground max-w-2xl mx-auto" style={{ animationDelay: "0.15s" }}>
            Our consultants have deep experience across multiple industries. We speak your language and understand your regulatory environment, competitive pressures, and operational nuances.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.name}
                className="animate-on-scroll opacity-0 group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500 text-center"
                style={{ animationDelay: `${0.2 + index * 0.08}s` }}
              >
                {/* Gradient Accent */}
                <div className={cn("absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", industry.accent)} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-4 relative inline-flex">
                    <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="absolute inset-0 blur-lg bg-primary/20 group-hover:bg-primary/30 transition-colors" />
                  </div>

                  {/* Name */}
                  <h3 className="font-sans text-sm font-medium tracking-wide text-foreground mb-2 group-hover:text-primary transition-colors">
                    {industry.name}
                  </h3>

                  {/* Description */}
                  <p className="font-serif text-xs text-muted-foreground leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="animate-on-scroll opacity-0 text-center" style={{ animationDelay: "0.6s" }}>
          <div className="inline-block p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/30">
            <p className="font-serif text-sm text-muted-foreground leading-relaxed max-w-2xl">
              Each industry practice brings pre-configured solutions, templates, and best practices developed through hundreds of implementations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
