"use client";

import { useEffect, useRef } from "react";
import { 
  Sparkles, 
  FileText, 
  Settings, 
  Users, 
  Compass,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

const models = [
  {
    icon: FileText,
    title: "Project-Based Delivery",
    description:
      "Fixed-scope, fixed-timeline implementations with clear deliverables and defined success criteria. Ideal for organizations with well-understood requirements and established timelines.",
    features: ["Fixed scope & timeline", "Clear deliverables", "Defined success criteria"],
    accent: "from-amber-500/20 to-transparent",
  },
  {
    icon: Settings,
    title: "Managed Services",
    description:
      "Ongoing support, monitoring, and optimization of your SAP environment. Our Managed Services team operates like a dedicated Department of Magical Maintenance—invisible until you need them, then indispensably effective.",
    features: ["24/7 monitoring", "Proactive optimization", "Dedicated support team"],
    accent: "from-emerald-500/20 to-transparent",
  },
  {
    icon: Users,
    title: "Staff Augmentation",
    description:
      "Need specialized skills for a specific initiative? We provide individual consultants or entire teams to supplement your internal capabilities. All our consultants are vetted, certified, and culturally aligned with your organization.",
    features: ["Vetted consultants", "Flexible engagement", "Cultural alignment"],
    accent: "from-blue-500/20 to-transparent",
  },
  {
    icon: Compass,
    title: "Advisory & Strategy",
    description:
      "Not sure where to begin? Our advisory services help you chart the right course. We assess your current state, define target architecture, build business cases, and create roadmaps that align technology investments with business strategy.",
    features: ["Current state assessment", "Target architecture", "Strategic roadmaps"],
    accent: "from-purple-500/20 to-transparent",
  },
];

export function EngagementModels() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-scale-in");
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
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <Sparkles className="w-5 h-5 text-primary" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <h2 className="animate-on-scroll opacity-0 font-sans text-3xl md:text-4xl font-medium tracking-tight mb-4" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">Our </span>
            <span className="text-gradient-gold">Engagement Models</span>
          </h2>
          <p className="animate-on-scroll opacity-0 font-serif text-muted-foreground max-w-2xl mx-auto" style={{ animationDelay: "0.15s" }}>
            Flexible engagement options designed to meet your specific needs and organizational context.
          </p>
        </div>

        {/* Models Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {models.map((model, index) => {
            const Icon = model.icon;
            return (
              <div
                key={model.title}
                className="animate-on-scroll opacity-0 group relative p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                {/* Gradient Accent */}
                <div className={cn("absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", model.accent)} />

                <div className="relative z-10">
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div className="relative flex-shrink-0">
                      <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="absolute inset-0 blur-xl bg-primary/20 group-hover:bg-primary/30 transition-colors" />
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      {/* Title */}
                      <h3 className="font-sans text-xl font-medium tracking-wide text-foreground mb-3 group-hover:text-primary transition-colors">
                        {model.title}
                      </h3>

                      {/* Description */}
                      <p className="font-serif text-muted-foreground leading-relaxed text-sm mb-4">
                        {model.description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-3">
                        {model.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-xs font-sans text-muted-foreground">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary/70" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                  <div className="absolute top-2 right-2 w-8 h-8 border-t border-r border-primary/20 group-hover:border-primary/40 transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
