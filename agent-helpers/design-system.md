# Design System Documentation

## Overview
This design system is inspired by the Finly UI design language, featuring a modern, vibrant aesthetic with soft edges, gentle shadows, and a warm color palette. The system prioritizes accessibility, clarity, and a welcoming user experience.

---

## Color Palette

### Brand Colors

#### Primary (Accent)
- **Value**: `hsl(66 100% 50%)`
- **Hex**: `#D4FF00`
- **Usage**: Primary CTAs, send button, active states, emphasis
- **Contrast**: Dark text on primary background for WCAG AA compliance

#### Secondary
- **Value**: `hsl(180 45% 85%)`
- **Hex**: `#B8E6E6`
- **Usage**: Secondary actions, alternative backgrounds, calm accents
- **Contrast**: Dark text for readability

### Neutral Colors

#### Background
- **Value**: `hsl(48 33% 97%)`
- **Description**: Warm cream/off-white
- **Usage**: Page background, creating a soft, inviting canvas

#### Foreground
- **Value**: `hsl(240 10% 10%)`
- **Description**: Deep charcoal
- **Usage**: Primary text, ensuring high contrast and readability

#### Card
- **Value**: `hsl(0 0% 100%)`
- **Description**: Pure white
- **Usage**: Message bubbles, elevated surfaces, containers

#### Muted
- **Value**: `hsl(240 5% 96%)`
- **Description**: Light gray
- **Usage**: Input backgrounds, subtle containers

#### Muted Foreground
- **Value**: `hsl(240 4% 46%)`
- **Description**: Medium gray
- **Usage**: Secondary text, labels, metadata

#### Border
- **Value**: `hsl(240 6% 90%)`
- **Description**: Soft gray
- **Usage**: Dividers, input borders, subtle separators

### Semantic Colors

#### Intensity Levels

**Mild**
- **Background**: `hsl(142 76% 73%)`
- **Foreground**: `hsl(142 76% 20%)`
- **Description**: Soft green tones
- **Usage**: Gentle debate mode indicator

**Moderate**
- **Background**: `hsl(45 93% 75%)`
- **Foreground**: `hsl(45 93% 25%)`
- **Description**: Warm yellow tones
- **Usage**: Balanced debate mode indicator

**Intense**
- **Background**: `hsl(0 84% 75%)`
- **Foreground**: `hsl(0 84% 30%)`
- **Description**: Soft red tones
- **Usage**: Strong debate mode indicator

#### Destructive
- **Background**: `hsl(0 84% 60%)`
- **Foreground**: `hsl(0 0% 98%)`
- **Description**: Error red
- **Usage**: Error messages, stop button, destructive actions

---

## Typography

### Font Family
- **Primary**: System font stack with Geist Sans fallback
- **Stack**: `var(--font-geist-sans), system-ui, sans-serif`
- **Features**: Ligatures enabled (`rlig`, `calt`)
- **Rendering**: Antialiased for smooth appearance

### Type Scale

| Size | Rem | Pixels | Line Height | Usage |
|------|-----|--------|-------------|-------|
| xs | 0.75rem | 12px | 1rem | Fine print, timestamps |
| sm | 0.875rem | 14px | 1.25rem | Labels, captions, metadata |
| base | 1rem | 16px | 1.5rem | Body text, standard content |
| lg | 1.125rem | 18px | 1.75rem | Emphasized text, subheadings |
| xl | 1.25rem | 20px | 1.75rem | Small headings |
| 2xl | 1.5rem | 24px | 2rem | Section headings |
| 3xl | 1.875rem | 30px | 2.25rem | Page titles |
| 4xl | 2.25rem | 36px | 2.5rem | Hero headings |

### Font Weights
- **Regular**: 400 (body text)
- **Medium**: 500 (buttons, labels)
- **Semibold**: 600 (subheadings)
- **Bold**: 700 (headings, emphasis)

---

## Spacing System

### Scale
Based on a 4px baseline grid with a 1.5 multiplier for larger increments.

| Token | Rem | Pixels | Usage |
|-------|-----|--------|-------|
| 0.5 | 0.125rem | 2px | Micro spacing |
| 1 | 0.25rem | 4px | Tight spacing |
| 2 | 0.5rem | 8px | Small gaps |
| 3 | 0.75rem | 12px | Compact spacing |
| 4 | 1rem | 16px | Default spacing |
| 5 | 1.25rem | 20px | Comfortable spacing |
| 6 | 1.5rem | 24px | Generous spacing (standard) |
| 8 | 2rem | 32px | Large spacing |
| 10 | 2.5rem | 40px | Extra large spacing |
| 12 | 3rem | 48px | Section spacing |

### Common Patterns
- **Container Padding**: 6 (24px)
- **Card Padding**: 5 (20px)
- **Button Padding**: 4 horizontal, 3 vertical
- **Message Gap**: 6 (24px)
- **Input Gap**: 3 (12px)

---

## Border Radius

### Scale

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| sm | calc(var(--radius-sm) - 0.25rem) | ~12px | Small elements |
| md | var(--radius-sm) | 16px | Buttons, inputs (compact) |
| lg | var(--radius) | 24px | Default cards |
| xl | var(--radius-lg) | 32px | Message bubbles |
| 2xl | 2rem | 32px | Large containers |
| 3xl | 2.5rem | 40px | Extra large surfaces |

### Design Principle
Generous border radius creates a friendly, approachable aesthetic. The default radius of 24px strikes a balance between modern and functional.

---

## Shadows

### Elevation System

#### Soft Shadow
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06);
```
- **Usage**: Cards, buttons, intensity selectors
- **Elevation**: Low (2-4px)
- **Opacity**: Very subtle (4-6%)

#### Soft Shadow Large
```css
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06), 0 2px 6px rgba(0, 0, 0, 0.04);
```
- **Usage**: Fixed header/footer, modals, dropdowns
- **Elevation**: Medium (8-12px)
- **Opacity**: Gentle (4-6%)

### Design Principle
Shadows are intentionally subtle to maintain a light, airy feel. Multiple layers create depth without heaviness.

---

## Components

### Message Bubbles

#### User Messages
- **Background**: Primary color (`#D4FF00`)
- **Text**: Primary foreground (dark)
- **Alignment**: Right (flex-end)
- **Max Width**: 85% of container
- **Padding**: 5 (20px)
- **Border Radius**: 2xl (32px)
- **Shadow**: Soft

#### AI Messages
- **Background**: Card (white)
- **Border**: 1px solid border color
- **Alignment**: Left (flex-start)
- **Max Width**: 85% of container
- **Padding**: 5 (20px)
- **Border Radius**: 2xl (32px)
- **Shadow**: Soft

#### Message Metadata
- **Font Size**: xs (12px)
- **Opacity**: 70%
- **Margin Bottom**: 2 (8px)
- **Color**: Inherited with reduced opacity

### Input Field

#### Textarea
- **Background**: Muted
- **Border**: 1px solid input color
- **Border Radius**: 2xl (32px)
- **Padding**: 5 horizontal, 4 vertical (20px/16px)
- **Font Size**: 15px
- **Line Height**: Relaxed
- **Min Height**: 56px
- **Max Height**: 200px
- **Auto-resize**: Yes

#### Focus State
- **Ring**: 2px solid ring color (primary)
- **Ring Offset**: 2px
- **Border**: Transparent

#### Disabled State
- **Opacity**: 50%
- **Cursor**: Not allowed

### Buttons

#### Primary Button (Send)
- **Background**: Primary color
- **Text**: Primary foreground
- **Padding**: 6 horizontal, 4 vertical (24px/16px)
- **Border Radius**: 2xl (32px)
- **Font Weight**: Medium (500)
- **Shadow**: Soft

#### Hover State
- **Background**: Primary with 90% opacity
- **Transition**: All properties, smooth

#### Active State
- **Transform**: Scale(0.95)
- **Duration**: 150ms

#### Disabled State
- **Opacity**: 50%
- **Cursor**: Not allowed

#### Stop Button
- **Background**: Destructive color
- **Text**: Destructive foreground
- **Same styling as primary otherwise**

### Intensity Selector

#### Container
- **Background**: Muted with 50% opacity
- **Padding**: 4 (16px)
- **Border Radius**: 2xl (32px)
- **Shadow**: Soft

#### Active Button
- **Background**: Intensity-specific color
- **Text**: Intensity-specific foreground
- **Shadow**: Soft
- **Font Weight**: Medium

#### Inactive Button
- **Background**: Card (white)
- **Hover Background**: Intensity color with 20% opacity
- **Text**: Foreground
- **Transition**: All properties

### Header

#### Container
- **Position**: Sticky top
- **Background**: Card with 80% opacity + backdrop blur
- **Border Bottom**: 1px solid border
- **Z-Index**: 10

#### Title
- **Font Size**: 3xl (30px)
- **Font Weight**: Bold
- **Tracking**: Tight
- **Alignment**: Center

#### Subtitle
- **Font Size**: sm (14px)
- **Color**: Muted foreground
- **Alignment**: Center

### Footer (Input Container)

#### Container
- **Position**: Fixed bottom
- **Background**: Card with 95% opacity + backdrop blur
- **Border Top**: 1px solid border
- **Shadow**: Soft large
- **Padding**: 6 (24px)

---

## Interactions & States

### Focus States
- **Ring**: 2px solid ring color
- **Ring Offset**: 2px
- **Outline**: None
- **Transition**: Shadow property, 150ms ease

### Hover States
- **Buttons**: Background opacity to 90%
- **Interactive Cards**: Subtle scale or background shift
- **Transition**: All properties, 150ms ease

### Active States
- **Buttons**: Scale(0.95)
- **Duration**: 150ms

### Disabled States
- **Opacity**: 50%
- **Cursor**: Not allowed
- **Interaction**: Prevented

### Loading States
- **Indicator**: Three animated dots
- **Color**: Accent color
- **Animation**: Pulse with staggered delays (0ms, 75ms, 150ms)

---

## Accessibility Guidelines

### Color Contrast
- **Text on Background**: Minimum 4.5:1 (WCAG AA)
- **Large Text**: Minimum 3:1
- **Interactive Elements**: Minimum 3:1 against adjacent colors

### Focus Indicators
- **Always visible**: 2px ring on focus-visible
- **High contrast**: Ring color matches primary
- **Offset**: 2px for clarity

### Semantic HTML
- Use proper heading hierarchy (h1 → h2 → h3)
- Form labels for all inputs
- ARIA labels where visual labels aren't present
- Landmark regions (header, main, footer)

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Enter to submit forms
- Escape to close modals/dialogs
- Tab order follows visual flow

### Screen Readers
- SR-only labels for icon buttons
- Descriptive ARIA labels
- Live regions for dynamic content
- Proper form field associations

---

## Design Tokens (CSS Variables)

### Root Variables
```css
:root {
  /* Colors */
  --background: 48 33% 97%;
  --foreground: 240 10% 10%;
  --card: 0 0% 100%;
  --card-foreground: 240 10% 10%;
  --primary: 66 100% 50%;
  --primary-foreground: 240 10% 10%;
  --secondary: 180 45% 85%;
  --secondary-foreground: 240 10% 10%;
  --accent: 66 100% 50%;
  --accent-foreground: 240 10% 10%;
  --muted: 240 5% 96%;
  --muted-foreground: 240 4% 46%;
  --destructive: 0 84% 60%;
  --destructive-foreground: 0 0% 98%;
  --border: 240 6% 90%;
  --input: 240 6% 90%;
  --ring: 66 100% 50%;
  
  /* Border Radius */
  --radius: 1.5rem;
  --radius-sm: 1rem;
  --radius-lg: 2rem;
  
  /* Intensity Colors */
  --mild: 142 76% 73%;
  --mild-foreground: 142 76% 20%;
  --moderate: 45 93% 75%;
  --moderate-foreground: 45 93% 25%;
  --intense: 0 84% 75%;
  --intense-foreground: 0 84% 30%;
}
```

### Usage in Tailwind
All color values use the `hsl(var(--variable))` format for consistency and easy theming.

---

## Implementation Notes

### Tailwind Configuration
The design system is implemented through Tailwind CSS with custom extensions in `tailwind.config.js`:
- Extended color palette with semantic tokens
- Custom border radius scale
- Typography scale with line heights
- Shadow utilities

### Global Styles
Applied in `app/globals.css`:
- CSS custom properties
- Font feature settings
- Focus state defaults
- Utility classes for shadows

### Component Patterns
- Use semantic color names (primary, muted, etc.) rather than specific colors
- Maintain consistent spacing using the spacing scale
- Apply transitions to interactive elements
- Follow the established shadow hierarchy

---

## Future Considerations

### Dark Mode
While not currently implemented, the design system is structured to support dark mode:
- All colors use HSL format for easy inversion
- Semantic color tokens allow mode-specific values
- Border and shadow adjustments for dark backgrounds

### Responsive Design
- Mobile-first approach
- Max-width constraints for readability
- Touch-friendly target sizes (minimum 44px)
- Responsive typography (consider fluid type scale)

### Animation
- Keep animations subtle and purposeful
- Use reduced motion queries for accessibility
- Standard duration: 150-300ms
- Easing: ease or ease-in-out

---

## Resources

### Inspiration
- Finly UI Design Reference
- Modern mobile app design patterns
- Material Design 3 (color system)
- Apple Human Interface Guidelines (spacing)

### Tools
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [HSL Color Picker](https://hslpicker.com/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Coolors Palette Generator](https://coolors.co/)

---

**Version**: 1.0  
**Last Updated**: October 2025  
**Maintained By**: Development Team

