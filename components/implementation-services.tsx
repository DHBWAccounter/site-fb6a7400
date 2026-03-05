"use client";

import { useEffect, useRef } from "react";
import { 
  Sparkles, 
  Rocket, 
  RefreshCw, 
  Cloud,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const implementations = [
  {
    icon: Rocket,
    title: "Greenfield Implementations",
    description:
      "Starting fresh? We guide you through complete SAP implementations using SAP Activate methodology. From project kickoff to go-live and beyond, we ensure your system is architected for scalability, security, and performance. Our implementation teams average 15+ years of experience—enough wisdom to anticipate problems before they materialize.",
    accent: "from-amber-500/20 to-transparent",
    link: "https://www.sap.com/products/s4hana.html",
    linkText: "Explore SAP S/4HANA",
  },
  {
    icon: RefreshCw,
    title: "Brownfield Migrations",
    description:
      "For organizations with existing SAP investments, we specialize in transforming legacy systems into modern platforms. We preserve your customizations while modernizing the underlying architecture. It's like renovating the castle without disturbing the ghosts.",
    accent: "from-purple-500/20 to-transparent",
    link: "https://www.sap.com/products/s4hana.html",
    linkText: "Learn About Migration Paths",
  },
  {
    icon: Cloud,
    title: "Hybrid Landscapes",
    description:
      "The modern enterprise rarely lives in one place. We design and implement hybrid architectures that leverage both on-premise and cloud solutions, ensuring seamless data flow and consistent user experience across your entire landscape.",
    accent: "from-blue-500/20 to-transparent",
    link: "https://www.sap.com/products/fiori.html",
    linkText: "Discover Cloud Solutions",
  },
];

export function ImplementationServices() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0 flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <Sparkles className="w-5 h-5 text-primary" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <h2 className="animate-on-scroll opacity-0 font-sans text-3xl md:text-4xl font-medium tracking-tight mb-4" style={{ animationDelay: "0.1s" }}>
            <span className="text-gradient-gold">Implementation</span>
            <span className="text-foreground"> Services</span>
          </h2>
          <p className="animate-on-scroll opacity-0 font-serif text-muted-foreground max-w-2xl mx-auto" style={{ animationDelay: "0.15s" }}>
            From greenfield deployments to complex migrations, we bring expertise and precision to every implementation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {implementations.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="animate-on-scroll opacity-0 group relative p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                {/* Gradient Accent */}
                <div className={cn("absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", service.accent)} />

                <div className="relative z-10 h-full flex flex-col">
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
                  <p className="font-serif text-muted-foreground leading-relaxed text-sm flex-grow mb-6">
                    {service.description}
                  </p>

                  {/* Link */}
                  <a
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-sans text-primary hover:text-amber-300 transition-colors group/link"
                  >
                    {service.linkText}
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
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
