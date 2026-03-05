import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="relative">
              <Sparkles className="w-6 h-6 text-primary" />
              <div className="absolute inset-0 blur-md bg-primary/30" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-sm font-semibold tracking-wider text-gradient-gold">
                HOGWARTS
              </span>
              <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                SAP Consultancy
              </span>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center justify-center gap-8">
            <Link
              href="/services"
              className="text-sm font-sans tracking-wide text-muted-foreground hover:text-primary transition-colors"
            >
              Services
            </Link>
            <a
              href="https://www.sap.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-sans tracking-wide text-muted-foreground hover:text-primary transition-colors"
            >
              SAP Platform
            </a>
            <Link
              href="/#contact"
              className="text-sm font-sans tracking-wide text-muted-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-xs text-muted-foreground font-serif">
              © {new Date().getFullYear()} Hogwarts SAP Consultancy
            </p>
            <p className="text-xs text-muted-foreground/60 font-serif mt-1">
              Where wizarding wisdom meets enterprise solutions
            </p>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div className="mt-8 pt-8 border-t border-border/30 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/30" />
          <Sparkles className="w-3 h-3 text-primary/40" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/30" />
        </div>
      </div>
    </footer>
  );
}
