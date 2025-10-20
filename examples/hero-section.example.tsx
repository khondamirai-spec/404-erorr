// components/hero-section.tsx
// Example: Using FuzzyText in a hero section

"use client"

import { FuzzyText } from "@/components/ui/fuzzy-text"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-6">
          <FuzzyText
            fontSize="clamp(3rem, 10vw, 8rem)"
            fontWeight={900}
            baseIntensity={0.15}
            hoverIntensity={0.4}
            className="mb-4"
          >
            GLITCH
          </FuzzyText>
        </div>
        
        <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
          Experience the future of interactive text effects.
          Hover over the text to see the glitch effect in action.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button className="rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90">
            Get Started
          </button>
          <button className="rounded-lg border border-input bg-background px-8 py-3 font-semibold transition hover:bg-accent hover:text-accent-foreground">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}

