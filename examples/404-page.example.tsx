// app/not-found.tsx
// Create a beautiful 404 page with FuzzyText

import Link from "next/link"
import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="text-center">
        <FuzzyText
          fontSize="clamp(4rem, 15vw, 12rem)"
          fontWeight={900}
          baseIntensity={0.2}
          hoverIntensity={0.6}
          className="mb-8"
        >
          404
        </FuzzyText>
        
        <h2 className="mb-4 text-3xl font-bold text-foreground">
          Page Not Found
        </h2>
        
        <p className="mb-8 text-lg text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <Link
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}

