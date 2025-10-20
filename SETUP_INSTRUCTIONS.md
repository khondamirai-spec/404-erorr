# FuzzyText Component Integration Guide

## 🚀 Initial Project Setup

Since this is an empty workspace, you need to set up a Next.js project with shadcn/ui, Tailwind CSS, and TypeScript.

### Step 1: Create Next.js Project with TypeScript

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

When prompted, choose:
- ✅ TypeScript: Yes
- ✅ ESLint: Yes  
- ✅ Tailwind CSS: Yes
- ✅ `/app` directory: Yes
- ❌ `/src` directory: No
- ✅ Import alias: Yes (@/*)
- Use default import alias (@/*)

### Step 2: Initialize shadcn/ui

```bash
npx shadcn@latest init
```

When prompted, choose:
- Style: Default
- Base color: Slate (or your preference)
- CSS variables: Yes

This will:
- Create `components/ui/` folder (required for shadcn components)
- Set up `lib/utils.ts` for cn() utility
- Configure `components.json` for shadcn CLI
- Update `tailwind.config.ts` with theme variables

### Step 3: Install Required Dependencies

```bash
npm install next-themes
```

## 📁 Why `/components/ui` Folder is Important

The `/components/ui` folder is the **standard convention** for shadcn/ui projects:

1. **Consistency**: All shadcn components live in this folder
2. **Import Aliases**: Components are imported as `@/components/ui/component-name`
3. **CLI Integration**: The shadcn CLI automatically adds components to this directory
4. **Separation of Concerns**: 
   - `/components/ui` → Reusable UI primitives
   - `/components` → Application-specific components

## 📦 Component Structure

After setup, your project structure should look like:

```
/
├── app/
│   ├── layout.tsx          # Root layout (add ThemeProvider here)
│   └── page.tsx            # Home page
├── components/
│   └── ui/
│       └── fuzzy-text.tsx  # ✅ Created
├── lib/
│   └── utils.ts            # shadcn utilities
├── components.json         # shadcn config
├── tailwind.config.ts      # Tailwind config
└── tsconfig.json           # TypeScript config
```

## 🎨 Component Integration

### 1. Add ThemeProvider to Root Layout

Update `app/layout.tsx`:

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
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### 2. Use the Component

The FuzzyText component is now ready to use in your pages:

```tsx
import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <FuzzyText
        fontSize="8rem"
        baseIntensity={0.18}
        hoverIntensity={0.5}
        enableHover={true}
      >
        404
      </FuzzyText>
    </div>
  )
}
```

## 🔍 Component Analysis

### Dependencies
- **next-themes**: Theme detection for color adaptation
- **React 18+**: Uses forwardRef, useEffect, useRef
- **TypeScript**: Fully typed component

### Props
- `children`: Text to display
- `fontSize`: Size (string with CSS units or number in px)
- `fontWeight`: Font weight (default: 900)
- `fontFamily`: Font family (default: inherit)
- `color`: Text color (default: uses CSS --foreground variable)
- `enableHover`: Enable hover effect (default: true)
- `baseIntensity`: Base fuzzy effect intensity (0-1, default: 0.18)
- `hoverIntensity`: Hover fuzzy effect intensity (0-1, default: 0.5)
- `className`: Additional CSS classes

### How It Works
1. Renders text to an offscreen canvas
2. Draws text line-by-line with random horizontal offset
3. Increases offset intensity on hover
4. Adapts to theme changes automatically
5. Uses Canvas API for performant animation

### Use Cases
- 404 error pages
- Hero sections
- Glitch/cyberpunk aesthetics
- Interactive headings
- Creative loading states

## 🎯 Next Steps

1. Run the setup commands above
2. The component files have been created in `components/ui/`
3. Add ThemeProvider to your root layout
4. Import and use the component in your pages

## 🐛 Troubleshooting

**"Module not found: Can't resolve '@/components/ui/fuzzy-text'"**
- Ensure you ran `npx create-next-app` with `--import-alias "@/*"`
- Check `tsconfig.json` has the correct paths configuration

**Theme colors not working**
- Make sure ThemeProvider is added to root layout
- Ensure `suppressHydrationWarning` is on `<html>` tag

**Canvas is blank**
- Wait for fonts to load (component handles this automatically)
- Check that children prop contains valid text

