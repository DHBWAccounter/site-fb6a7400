"use client";

import { useEffect, useRef } from "react";
import { 
  Wand2, 
  Palette, 
  Link2, 
  Users, 
  Code,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Wand2,
    title: "SAP S/4HANA Transformation",
    description:
      "Like a proper Transfiguration spell, we convert your legacy systems into modern, intelligent enterprises. Our approach ensures zero data loss and minimal disruption—no Polyjuice Potion required.",
    accent: "from-amber-500/20 to-transparent",
  },
  {
    icon: Palette,
    title: "SAP Fiori & UX Design",
    description:
      "We craft user experiences so intuitive, even a Muggle could navigate them. Our design philosophy centers on reducing clicks and increasing magical productivity across your organization.",
    accent: "from-purple-500/20 to-transparent",
  },
  {
    icon: Link2,
    title: "Integration & API Management",
    description:
      "We connect disparate systems faster than you can say \"Portus!\" From legacy on-premise applications to cloud-native solutions, we build bridges between platforms that actually work.",
    accent: "from-blue-500/20 to-transparent",
  },
  {
    icon: Users,
    title: "SAP SuccessFactors Implementation",
    description:
      "Your people are your greatest treasure. We implement HR solutions that treat every employee like the Chosen One—with personalized development paths, seamless onboarding, and performance management that actually makes sense.",
    accent: "from-emerald-500/20 to-transparent",
  },
  {
    icon: Code,
    title: "Custom ABAP Development",
    description:
      "When standard spells won't suffice, our developers write custom incantations in ABAP. From bespoke reports to complex workflow extensions, we code solutions tailored to your unique business requirements.",
    accent: "from-rose-500/20 to-transparent",
  },
];

export function Services() {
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
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <Sparkles className="w-5 h-5 text-primary" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <h2 className="animate-on-scroll opacity-0 font-sans text-3xl md:text-5xl font-medium tracking-tight mb-4" style={{ animationDelay: "0.1s" }}>
            <span className="text-gradient-gold">Our Enchanted</span>
            <br />
            <span className="text-foreground">Services</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={cn(
                  "animate-on-scroll opacity-0 group relative p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500",
                  index === 4 && "lg:col-span-1 lg:col-start-2"
                )}
                style={{ animationDelay: `${0.15 + index * 0.1}s` }}
              >
                {/* Gradient Accent */}
                <div className={cn("absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", service.accent)} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 relative inline-flex">
                    <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="absolute inset-0 blur-xl bg-primary/20 group-hover:bg-primary/30 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="font-sans text-xl font-medium tracking-wide text-foreground mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-serif text-muted-foreground leading-relaxed text-sm">
                    {service.description}
                  </p>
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
