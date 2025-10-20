# FuzzyText Component

A beautiful, interactive React component that creates a glitchy "fuzzy" text effect using Canvas API. Perfect for 404 pages, hero sections, and creative UI elements.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat&logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-14+-000000?style=flat&logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4+-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

## ✨ Features

- 🎨 **Theme-aware**: Automatically adapts to light/dark themes
- 🖱️ **Interactive**: Hover effect increases the fuzzy intensity
- 📱 **Touch-friendly**: Supports touch devices
- ⚡ **Performant**: Uses Canvas API for smooth 60fps animation
- 🎯 **Fully typed**: Written in TypeScript with complete type definitions
- 🎛️ **Customizable**: Control intensity, colors, fonts, and more
- ♿ **Accessible**: Proper ref forwarding and cleanup

## 🚀 Quick Start

### Prerequisites

This component requires:
- Next.js 14+ (with App Router)
- React 18+
- TypeScript
- Tailwind CSS
- shadcn/ui project structure

### Installation

1. **Setup the project** (if starting from scratch):

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
npx shadcn@latest init
npm install next-themes
```

2. **Component files are already created**:
   - `components/ui/fuzzy-text.tsx` ✅
   - `components/demo.tsx` ✅

3. **Add ThemeProvider** to `app/layout.tsx`

4. **Start using it!**

📖 See [QUICK_START.md](./QUICK_START.md) for detailed setup instructions.

## 💻 Usage

### Basic Example

```tsx
import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function Page() {
  return (
    <FuzzyText>
      404
    </FuzzyText>
  )
}
```

### Advanced Examples

```tsx
// Custom styling
<FuzzyText
  fontSize="8rem"
  fontWeight={900}
  color="#ff0000"
  className="my-custom-class"
>
  ERROR
</FuzzyText>

// Subtle effect
<FuzzyText
  baseIntensity={0.1}
  hoverIntensity={0.3}
>
  Subtle Glitch
</FuzzyText>

// Intense glitch
<FuzzyText
  baseIntensity={0.5}
  hoverIntensity={0.9}
>
  INTENSE
</FuzzyText>

// Static (no hover)
<FuzzyText
  enableHover={false}
  baseIntensity={0.25}
>
  Static Text
</FuzzyText>
```

## 🎛️ Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | *required* | The text content to display |
| `fontSize` | `number \| string` | `"clamp(2rem, 8vw, 8rem)"` | Font size (number in px or CSS string) |
| `fontWeight` | `string \| number` | `900` | Font weight |
| `fontFamily` | `string` | `"inherit"` | Font family |
| `color` | `string` | `undefined` | Text color (defaults to theme foreground) |
| `enableHover` | `boolean` | `true` | Enable hover interaction |
| `baseIntensity` | `number` | `0.18` | Base fuzzy effect intensity (0-1) |
| `hoverIntensity` | `number` | `0.5` | Hover fuzzy effect intensity (0-1) |
| `className` | `string` | `undefined` | Additional CSS classes |

## 🎨 Use Cases

- **404 Error Pages**: Create eye-catching error pages
- **Hero Sections**: Add dynamic text to landing pages
- **Loading States**: Creative loading indicators
- **Cyberpunk/Glitch Aesthetic**: Perfect for tech/gaming sites
- **Interactive Headings**: Engage users with hover effects

## 🏗️ How It Works

1. Renders text to an offscreen canvas
2. Draws the text line-by-line to the visible canvas
3. Each line gets a random horizontal offset
4. Offset increases on hover for interactive effect
5. Runs at 60fps using `requestAnimationFrame`
6. Automatically cleans up event listeners and animations

## 📦 Dependencies

- `react` ^18.3.0
- `react-dom` ^18.3.0
- `next` ^14.2.0
- `next-themes` ^0.3.0

## 🔧 Technical Details

- **Canvas API**: Uses 2D canvas for rendering
- **Performance**: Optimized with `requestAnimationFrame`
- **Memory**: Proper cleanup to prevent leaks
- **Fonts**: Waits for font loading via `document.fonts.ready`
- **Theme**: Uses `next-themes` for theme detection

## 📁 Project Structure

```
/
├── components/
│   ├── ui/
│   │   └── fuzzy-text.tsx    # Main component
│   └── demo.tsx               # Demo/example usage
├── app/
│   ├── layout.tsx             # Add ThemeProvider here
│   └── page.tsx               # Use the component here
├── SETUP_INSTRUCTIONS.md      # Detailed setup guide
├── QUICK_START.md             # Quick reference
└── README.md                  # This file
```

## 🐛 Troubleshooting

**Component is blank**
- Ensure `ThemeProvider` is added to root layout
- Check that children contains text content
- Verify fonts are loaded

**TypeScript errors**
- Run `npm install` to install all dependencies
- Check `tsconfig.json` has correct path aliases

**Theme not working**
- Add `suppressHydrationWarning` to `<html>` tag
- Verify `next-themes` is installed

## 📝 License

This component is provided as-is for use in your projects.

## 🤝 Contributing

Feel free to customize and adapt this component for your needs!

---

Made with ❤️ for the Next.js and shadcn/ui community

