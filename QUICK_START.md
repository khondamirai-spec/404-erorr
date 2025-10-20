# Quick Start Guide

## 📦 Installation Commands

Run these commands in order:

```bash
# 1. Initialize Next.js project with TypeScript and Tailwind
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"

# 2. Initialize shadcn/ui
npx shadcn@latest init

# 3. Install required dependency
npm install next-themes
```

## ✅ Component Files Created

- ✅ `components/ui/fuzzy-text.tsx` - Main FuzzyText component
- ✅ `components/demo.tsx` - Demo/example component
- ✅ `SETUP_INSTRUCTIONS.md` - Detailed setup guide

## 🎯 Next Steps

1. **Add ThemeProvider** to `app/layout.tsx`:

```tsx
import { ThemeProvider } from "next-themes"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

2. **Use in your pages** (`app/page.tsx`):

```tsx
import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <FuzzyText fontSize="8rem" enableHover>
        404
      </FuzzyText>
    </main>
  )
}
```

3. **Run development server**:

```bash
npm run dev
```

Visit http://localhost:3000 to see your component in action!

## 📝 Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Text to display |
| `fontSize` | number \| string | `"clamp(2rem, 8vw, 8rem)"` | Font size |
| `fontWeight` | string \| number | `900` | Font weight |
| `fontFamily` | string | `"inherit"` | Font family |
| `color` | string | `undefined` | Text color (defaults to theme foreground) |
| `enableHover` | boolean | `true` | Enable hover effect |
| `baseIntensity` | number | `0.18` | Base fuzzy intensity (0-1) |
| `hoverIntensity` | number | `0.5` | Hover fuzzy intensity (0-1) |
| `className` | string | `undefined` | Additional CSS classes |

## 🎨 Example Variations

```tsx
// Subtle effect
<FuzzyText baseIntensity={0.1} hoverIntensity={0.3}>
  Hello
</FuzzyText>

// Intense glitch
<FuzzyText baseIntensity={0.5} hoverIntensity={0.9}>
  GLITCH
</FuzzyText>

// Custom color
<FuzzyText color="#ff0000" fontSize="4rem">
  Error
</FuzzyText>

// No hover effect
<FuzzyText enableHover={false} baseIntensity={0.25}>
  Static
</FuzzyText>
```

