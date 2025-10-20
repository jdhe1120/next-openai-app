# Quick Reference Guide

Fast lookup for common design system values and patterns.

---

## 🎨 Colors (Most Used)

| Usage | Tailwind Class | Value |
|-------|----------------|-------|
| Primary button | `bg-primary text-primary-foreground` | Lime yellow |
| Card background | `bg-card` | White |
| Page background | `bg-background` | Warm cream |
| Body text | `text-foreground` | Dark charcoal |
| Secondary text | `text-muted-foreground` | Medium gray |
| Input background | `bg-muted` | Light gray |
| Borders | `border-border` | Soft gray |
| Error/Stop | `bg-destructive text-destructive-foreground` | Red |

---

## 📏 Spacing

| Pixels | Rem | Tailwind | Common Use |
|--------|-----|----------|------------|
| 8px | 0.5rem | `2` | Small gaps |
| 12px | 0.75rem | `3` | Compact spacing |
| 16px | 1rem | `4` | Default spacing |
| 20px | 1.25rem | `5` | Card padding |
| 24px | 1.5rem | `6` | Page padding, gaps |
| 32px | 2rem | `8` | Large spacing |

---

## 🔘 Border Radius

| Pixels | Tailwind | Usage |
|--------|----------|-------|
| 16px | `rounded-md` | Compact buttons |
| 24px | `rounded-lg` | Default cards |
| 32px | `rounded-2xl` | Message bubbles, inputs |
| 40px | `rounded-3xl` | Large containers |

---

## 🌫️ Shadows

| Name | Tailwind | Usage |
|------|----------|-------|
| Soft | `shadow-soft` | Cards, buttons |
| Soft Large | `shadow-soft-lg` | Header, footer |

---

## 📝 Typography

| Size | Tailwind | Pixels | Usage |
|------|----------|--------|-------|
| Extra Small | `text-xs` | 12px | Labels, timestamps |
| Small | `text-sm` | 14px | Captions, metadata |
| Base | `text-base` | 16px | Body text |
| Large | `text-lg` | 18px | Subheadings |
| 2X Large | `text-2xl` | 24px | Section headings |
| 3X Large | `text-3xl` | 30px | Page titles |

---

## 🎯 Common Patterns

### Button (Primary)
```tsx
className="px-6 py-4 bg-primary text-primary-foreground rounded-2xl 
           hover:bg-primary/90 transition-all font-medium shadow-soft 
           active:scale-95"
```

### Card
```tsx
className="bg-card border border-border rounded-2xl p-5 shadow-soft"
```

### Input
```tsx
className="w-full px-5 py-4 bg-muted border border-input rounded-2xl 
           focus:ring-2 focus:ring-ring focus:border-transparent"
```

### Message Bubble (User)
```tsx
className="max-w-[85%] p-5 rounded-2xl shadow-soft bg-primary 
           text-primary-foreground"
```

### Message Bubble (AI)
```tsx
className="max-w-[85%] p-5 rounded-2xl shadow-soft bg-card border 
           border-border"
```

---

## ⚡ Interactive States

### Hover
```tsx
hover:bg-primary/90  // Reduce opacity
hover:bg-muted       // Change background
hover:scale-105      // Subtle scale
```

### Focus
```tsx
focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
```

### Active
```tsx
active:scale-95  // Press effect
```

### Disabled
```tsx
disabled:opacity-50 disabled:cursor-not-allowed
```

---

## 🎭 Intensity Levels

| Level | Active Class | Inactive Hover |
|-------|-------------|----------------|
| Mild | `bg-mild text-mild-foreground` | `hover:bg-mild/20` |
| Moderate | `bg-moderate text-moderate-foreground` | `hover:bg-moderate/20` |
| Intense | `bg-intense text-intense-foreground` | `hover:bg-intense/20` |

---

## 📱 Layout

### Page Container
```tsx
className="flex flex-col min-h-screen"
```

### Content Container
```tsx
className="max-w-4xl mx-auto px-6"
```

### Sticky Header
```tsx
className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg border-b 
           border-border"
```

### Fixed Footer
```tsx
className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg 
           border-t border-border shadow-soft-lg"
```

---

## ♿ Accessibility

### Focus Ring
```tsx
focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
```

### Screen Reader Only
```tsx
className="sr-only"
```

### ARIA Labels
```tsx
aria-label="Descriptive text"
aria-labelledby="element-id"
```

---

## 🔧 Utilities

### Opacity
```tsx
bg-primary/90   // 90% opacity
bg-card/80      // 80% opacity
text-foreground/70  // 70% opacity
```

### Backdrop Effects
```tsx
backdrop-blur-lg  // Glassmorphism
backdrop-blur-sm  // Subtle blur
```

### Transitions
```tsx
transition-all      // All properties
transition-colors   // Color changes only
transition-transform  // Transform only
```

---

## 📦 Component Sizing

### Buttons
- **Padding**: `px-6 py-4` (24px × 16px)
- **Min Height**: 56px
- **Font**: Medium weight

### Inputs
- **Padding**: `px-5 py-4` (20px × 16px)
- **Min Height**: 56px
- **Font**: 15px

### Cards
- **Padding**: `p-5` (20px)
- **Gap between**: `space-y-6` (24px)

### Message Bubbles
- **Padding**: `p-5` (20px)
- **Max Width**: 85%
- **Gap**: `space-y-6` (24px)

---

## 🎬 Animations

### Loading Dots
```tsx
<div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
```

### Button Press
```tsx
active:scale-95
```

### Hover Scale
```tsx
hover:scale-105 transition-transform
```

---

## 📋 Checklist

Before committing a component:

- [ ] Uses semantic color tokens
- [ ] Follows spacing scale
- [ ] Has focus states
- [ ] Has hover/active states
- [ ] Includes ARIA labels
- [ ] Proper border radius
- [ ] Appropriate shadow
- [ ] Responsive behavior
- [ ] TypeScript types

---

## 🚀 Common Commands

### Run dev server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Type check
```bash
npx tsc --noEmit
```

### Lint
```bash
npm run lint
```

---

**Tip**: Keep this guide open while developing for quick reference!

**Last Updated**: October 2025

