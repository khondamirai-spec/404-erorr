# 🚀 Installation Guide

## One-Time Setup (5 minutes)

Copy and paste these commands into your terminal:

### Step 1: Create Next.js Project
```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

**What this does:**
- ✅ Sets up Next.js 14+ with App Router
- ✅ Configures TypeScript
- ✅ Installs Tailwind CSS
- ✅ Sets up `@/*` import alias

---

### Step 2: Initialize shadcn/ui
```bash
npx shadcn@latest init
```

**When prompted, choose:**
- Style: **Default** (or your preference)
- Base color: **Slate** (or your preference)
- CSS variables: **Yes** ✅

**What this does:**
- ✅ Creates `/components/ui` folder
- ✅ Sets up `lib/utils.ts` with `cn()` utility
- ✅ Configures Tailwind with CSS variables
- ✅ Creates `components.json`

---

### Step 3: Install Required Dependency
```bash
npm install next-themes
```

**What this does:**
- ✅ Installs theme detection for light/dark mode
- ✅ Required for the FuzzyText component

---

## ✅ Component Files Ready

The following files are already created and ready to use:

### Production Files
- ✅ `components/ui/fuzzy-text.tsx` - Main component
- ✅ `components/demo.tsx` - Demo component

### Documentation
- ✅ `README.md` - Overview
- ✅ `QUICK_START.md` - Quick reference
- ✅ `SETUP_INSTRUCTIONS.md` - Detailed guide
- ✅ `DEPENDENCIES.md` - Dependency analysis
- ✅ `PROJECT_SUMMARY.md` - Complete summary

### Examples
- ✅ `examples/app-layout.example.tsx` - Layout setup
- ✅ `examples/app-page.example.tsx` - Basic usage
- ✅ `examples/404-page.example.tsx` - 404 page
- ✅ `examples/hero-section.example.tsx` - Hero section
- ✅ `examples/interactive-demo.example.tsx` - Interactive demo

---

## 🎨 Configure ThemeProvider

After running the commands above, update your `app/layout.tsx`:

```tsx
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "next-themes"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FuzzyText Component",
  description: "Interactive glitchy text effect",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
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

**Key points:**
- Add `suppressHydrationWarning` to `<html>` tag
- Wrap children with `ThemeProvider`
- Import from `next-themes`

---

## 🎯 Use the Component

In your `app/page.tsx`:

```tsx
import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <FuzzyText
        fontSize="8rem"
        baseIntensity={0.18}
        hoverIntensity={0.5}
      >
        404
      </FuzzyText>
    </main>
  )
}
```

---

## 🏃 Run Development Server

```bash
npm run dev
```

Visit: **http://localhost:3000**

---

## 📋 Verification Checklist

After installation, verify everything works:

- [ ] `npm run dev` starts without errors
- [ ] Component renders on the page
- [ ] Hover effect works (text glitches more on hover)
- [ ] Theme switching works (if you add theme toggle)
- [ ] No TypeScript errors
- [ ] No console warnings

---

## 🐛 Common Issues

### Issue: "Module not found: '@/components/ui/fuzzy-text'"
**Solution:** 
- Make sure you ran `npx create-next-app` with `--import-alias "@/*"`
- Check `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Issue: Component is blank/white canvas
**Solution:**
- Ensure `ThemeProvider` is added to `app/layout.tsx`
- Add `suppressHydrationWarning` to `<html>` tag
- Check that `children` prop contains text

### Issue: "Cannot find module 'next-themes'"
**Solution:**
```bash
npm install next-themes
```

### Issue: Hover effect not working
**Solution:**
- Ensure `enableHover={true}` (it's true by default)
- Try increasing `hoverIntensity` value
- Check that JavaScript is enabled

---

## 📦 Project Structure After Installation

```
your-project/
├── app/
│   ├── layout.tsx          ← Add ThemeProvider here
│   ├── page.tsx            ← Use FuzzyText here
│   └── globals.css
│
├── components/
│   ├── ui/
│   │   └── fuzzy-text.tsx  ← Already created ✅
│   └── demo.tsx            ← Already created ✅
│
├── lib/
│   └── utils.ts            ← Created by shadcn init
│
├── examples/               ← Already created ✅
│   └── ...
│
├── node_modules/           ← After npm install
├── package.json            ← After create-next-app
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── components.json         ← Created by shadcn init
```

---

## 🎉 You're Done!

The component is ready to use. Explore the `/examples` folder for more usage patterns.

### Next Steps:
1. ✅ Customize the component props
2. ✅ Try different intensity values
3. ✅ Create a 404 page (see `examples/404-page.example.tsx`)
4. ✅ Build a hero section (see `examples/hero-section.example.tsx`)
5. ✅ Create interactive demos (see `examples/interactive-demo.example.tsx`)

---

## 📚 Learn More

- **Props Documentation:** See `README.md`
- **Dependency Analysis:** See `DEPENDENCIES.md`
- **Usage Examples:** See `/examples` folder
- **Quick Reference:** See `QUICK_START.md`

---

**Need help?** Check the troubleshooting section above or review the example files.

**Happy coding! 🚀**

