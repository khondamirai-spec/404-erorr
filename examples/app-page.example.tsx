// app/page.tsx
// Example usage of the FuzzyText component

import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-24">
      <div className="mb-8">
        <FuzzyText
          fontSize="8rem"
          fontWeight={900}
          baseIntensity={0.18}
          hoverIntensity={0.5}
          enableHover={true}
        >
          404
        </FuzzyText>
      </div>
      
      <p className="text-xl text-muted-foreground">
        Hover over the text to see the effect
      </p>
    </main>
  )
}

