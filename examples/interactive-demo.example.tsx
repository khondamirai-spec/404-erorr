// components/interactive-demo.tsx
// Example: Interactive demo with controls

"use client"

import { useState } from "react"
import { FuzzyText } from "@/components/ui/fuzzy-text"

export function InteractiveDemo() {
  const [text, setText] = useState("DEMO")
  const [enableHover, setEnableHover] = useState(true)
  const [baseIntensity, setBaseIntensity] = useState(0.18)
  const [hoverIntensity, setHoverIntensity] = useState(0.5)
  const [fontSize, setFontSize] = useState(120)

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto">
        <h1 className="mb-8 text-4xl font-bold">FuzzyText Interactive Demo</h1>
        
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Preview */}
          <div className="flex items-center justify-center rounded-lg border border-border bg-card p-12">
            <FuzzyText
              fontSize={fontSize}
              baseIntensity={baseIntensity}
              hoverIntensity={hoverIntensity}
              enableHover={enableHover}
            >
              {text}
            </FuzzyText>
          </div>

          {/* Controls */}
          <div className="space-y-6 rounded-lg border border-border bg-card p-6">
            <h2 className="text-2xl font-semibold">Controls</h2>
            
            {/* Text Input */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Text
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                maxLength={20}
              />
            </div>

            {/* Font Size */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Font Size: {fontSize}px
              </label>
              <input
                type="range"
                min="40"
                max="200"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Base Intensity */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Base Intensity: {baseIntensity.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={baseIntensity}
                onChange={(e) => setBaseIntensity(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Hover Intensity */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Hover Intensity: {hoverIntensity.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={hoverIntensity}
                onChange={(e) => setHoverIntensity(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Enable Hover */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="enableHover"
                checked={enableHover}
                onChange={(e) => setEnableHover(e.target.checked)}
                className="h-4 w-4"
              />
              <label htmlFor="enableHover" className="text-sm font-medium">
                Enable Hover Effect
              </label>
            </div>

            {/* Code Preview */}
            <div className="rounded-md bg-muted p-4">
              <p className="mb-2 text-sm font-medium">Code:</p>
              <pre className="overflow-x-auto text-xs">
{`<FuzzyText
  fontSize={${fontSize}}
  baseIntensity={${baseIntensity}}
  hoverIntensity={${hoverIntensity}}
  enableHover={${enableHover}}
>
  ${text}
</FuzzyText>`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

