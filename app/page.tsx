import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <FuzzyText
        fontSize="clamp(4rem, 15vw, 12rem)"
        fontWeight={900}
        baseIntensity={0.18}
        hoverIntensity={0.5}
        enableHover
      >
        404
      </FuzzyText>
    </main>
  )
}

