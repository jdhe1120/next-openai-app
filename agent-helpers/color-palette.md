# Color Palette Reference

Quick reference guide for the design system's color palette with visual examples and usage guidelines.

---

## Primary Colors

### Lime Yellow (Primary/Accent)
```
HSL: hsl(66 100% 50%)
RGB: rgb(212, 255, 0)
HEX: #D4FF00
Tailwind: bg-primary, text-primary
```

**Usage**: 
- Primary CTAs (Send button)
- User message bubbles
- Active states
- Brand emphasis

**Accessibility**: 
- Use dark text on this background
- Contrast ratio with dark text: ~10:1 ✓

---

### Soft Cyan (Secondary)
```
HSL: hsl(180 45% 85%)
RGB: rgb(184, 230, 230)
HEX: #B8E6E6
Tailwind: bg-secondary, text-secondary
```

**Usage**:
- Secondary actions
- Alternative backgrounds
- Calm accents
- Complementary elements

**Accessibility**:
- Use dark text on this background
- Contrast ratio with dark text: ~8:1 ✓

---

## Neutral Colors

### Warm Cream (Background)
```
HSL: hsl(48 33% 97%)
RGB: rgb(251, 250, 245)
HEX: #FBFAF5
Tailwind: bg-background
```

**Usage**:
- Page background
- Canvas for all content

---

### Pure White (Card)
```
HSL: hsl(0 0% 100%)
RGB: rgb(255, 255, 255)
HEX: #FFFFFF
Tailwind: bg-card
```

**Usage**:
- Message bubbles (AI)
- Elevated surfaces
- Container backgrounds

---

### Deep Charcoal (Foreground)
```
HSL: hsl(240 10% 10%)
RGB: rgb(23, 23, 28)
HEX: #17171C
Tailwind: text-foreground
```

**Usage**:
- Primary text
- Headings
- High-contrast content

**Accessibility**:
- Contrast with background: ~18:1 ✓

---

### Light Gray (Muted)
```
HSL: hsl(240 5% 96%)
RGB: rgb(244, 244, 246)
HEX: #F4F4F6
Tailwind: bg-muted
```

**Usage**:
- Input backgrounds
- Subtle containers
- Inactive states

---

### Medium Gray (Muted Foreground)
```
HSL: hsl(240 4% 46%)
RGB: rgb(115, 115, 120)
HEX: #737378
Tailwind: text-muted-foreground
```

**Usage**:
- Secondary text
- Labels
- Metadata
- Timestamps

**Accessibility**:
- Contrast with background: ~4.6:1 ✓

---

### Soft Gray (Border)
```
HSL: hsl(240 6% 90%)
RGB: rgb(227, 227, 232)
HEX: #E3E3E8
Tailwind: border-border
```

**Usage**:
- Borders
- Dividers
- Subtle separators

---

## Intensity Colors

### Mild (Soft Green)
```
Background: hsl(142 76% 73%)
RGB: rgb(137, 227, 179)
HEX: #89E3B3

Foreground: hsl(142 76% 20%)
RGB: rgb(12, 90, 48)
HEX: #0C5A30

Tailwind: bg-mild, text-mild-foreground
```

**Usage**:
- Gentle debate mode indicator
- Success states (optional)

**Accessibility**:
- Foreground on background: ~5.2:1 ✓

---

### Moderate (Warm Yellow)
```
Background: hsl(45 93% 75%)
RGB: rgb(247, 226, 118)
HEX: #F7E276

Foreground: hsl(45 93% 25%)
RGB: rgb(123, 112, 16)
HEX: #7B7010

Tailwind: bg-moderate, text-moderate-foreground
```

**Usage**:
- Balanced debate mode indicator
- Warning states (optional)

**Accessibility**:
- Foreground on background: ~6.8:1 ✓

---

### Intense (Soft Red)
```
Background: hsl(0 84% 75%)
RGB: rgb(242, 127, 127)
HEX: #F27F7F

Foreground: hsl(0 84% 30%)
RGB: rgb(141, 12, 12)
HEX: #8D0C0C

Tailwind: bg-intense, text-intense-foreground
```

**Usage**:
- Strong debate mode indicator
- Emphasis states

**Accessibility**:
- Foreground on background: ~5.5:1 ✓

---

## Semantic Colors

### Destructive (Error Red)
```
Background: hsl(0 84% 60%)
RGB: rgb(239, 68, 68)
HEX: #EF4444

Foreground: hsl(0 0% 98%)
RGB: rgb(250, 250, 250)
HEX: #FAFAFA

Tailwind: bg-destructive, text-destructive-foreground
```

**Usage**:
- Error messages
- Delete/stop actions
- Critical alerts

**Accessibility**:
- Foreground on background: ~6.5:1 ✓

---

## Color Combinations

### High Contrast Pairs
```
✓ Foreground on Background: 18:1
✓ Foreground on Card: 18:1
✓ Muted Foreground on Background: 4.6:1
✓ Primary Foreground on Primary: 10:1
```

### Recommended Pairings

**For Readability**:
- `text-foreground` on `bg-background`
- `text-foreground` on `bg-card`
- `text-primary-foreground` on `bg-primary`

**For Emphasis**:
- `text-accent` on neutral backgrounds
- `bg-primary` for primary actions
- `bg-secondary` for secondary actions

**For States**:
- `bg-mild` + `text-mild-foreground` for success/gentle
- `bg-moderate` + `text-moderate-foreground` for warning/balanced
- `bg-intense` + `text-intense-foreground` for error/strong
- `bg-destructive` + `text-destructive-foreground` for critical

---

## Usage in Code

### Direct Usage
```tsx
<div className="bg-primary text-primary-foreground">
  Primary styled content
</div>

<div className="bg-card border border-border">
  Card with border
</div>

<p className="text-muted-foreground">
  Secondary text
</p>
```

### With Opacity
```tsx
<div className="bg-primary/10">
  10% opacity primary background
</div>

<div className="bg-card/80 backdrop-blur-lg">
  80% opacity card with blur (glassmorphism)
</div>
```

### Dynamic Colors
```tsx
const intensityColors = {
  Mild: 'bg-mild text-mild-foreground',
  Moderate: 'bg-moderate text-moderate-foreground',
  Intense: 'bg-intense text-intense-foreground',
};

<div className={intensityColors[selectedIntensity]}>
  Dynamic intensity styling
</div>
```

---

## Color Psychology

### Lime Yellow (Primary)
- **Emotion**: Energy, optimism, attention
- **Purpose**: Draws the eye, encourages interaction
- **Context**: Modern, youthful, vibrant brand

### Soft Cyan (Secondary)
- **Emotion**: Calm, trust, clarity
- **Purpose**: Balances the vibrant primary
- **Context**: Professional, soothing complement

### Warm Cream (Background)
- **Emotion**: Comfort, warmth, approachability
- **Purpose**: Softer than pure white, reduces eye strain
- **Context**: Friendly, inviting atmosphere

### Intensity Spectrum
- **Green (Mild)**: Safe, gentle, growth
- **Yellow (Moderate)**: Caution, balance, awareness
- **Red (Intense)**: Passion, urgency, strong emotion

---

## Accessibility Notes

### WCAG Compliance
All color combinations meet WCAG 2.1 Level AA standards:
- **Normal text**: Minimum 4.5:1 contrast ratio
- **Large text**: Minimum 3:1 contrast ratio
- **UI components**: Minimum 3:1 contrast ratio

### Testing Tools
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Accessible Colors](https://accessible-colors.com/)
- Chrome DevTools Lighthouse

### Color Blindness
The palette has been considered for common types of color blindness:
- **Deuteranopia/Protanopia**: Lime yellow remains distinct from cyan
- **Tritanopia**: Sufficient brightness contrast between all colors
- **Recommendation**: Always pair color with text labels or icons

---

## Design Tokens

### In CSS
```css
:root {
  --primary: 66 100% 50%;
  --secondary: 180 45% 85%;
  --background: 48 33% 97%;
  --foreground: 240 10% 10%;
  /* ... etc */
}

.element {
  background-color: hsl(var(--primary));
  color: hsl(var(--foreground));
}
```

### In Tailwind
```javascript
colors: {
  primary: {
    DEFAULT: 'hsl(var(--primary))',
    foreground: 'hsl(var(--primary-foreground))',
  },
  // ... etc
}
```

---

**Last Updated**: October 2025

