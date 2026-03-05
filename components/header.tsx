"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-primary group-hover:text-amber-300 transition-colors" />
              <div className="absolute inset-0 blur-md bg-primary/30 group-hover:bg-amber-300/40 transition-colors" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-lg font-semibold tracking-wider text-gradient-gold">
                HOGWARTS
              </span>
              <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
                SAP Consultancy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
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
              className="px-6 py-2.5 bg-primary text-primary-foreground font-sans text-sm tracking-wide rounded-lg hover:bg-amber-400 transition-all glow-gold-subtle hover:glow-gold"
            >
              Begin Your Journey
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border/50 pt-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link
                href="/services"
                className="text-sm font-sans tracking-wide text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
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
                className="px-6 py-2.5 bg-primary text-primary-foreground font-sans text-sm tracking-wide rounded-lg text-center hover:bg-amber-400 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Begin Your Journey
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
