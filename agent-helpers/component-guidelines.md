# Component Guidelines

## Overview
This document provides practical guidelines for implementing UI components consistently with our design system.

---

## Component Checklist

When creating or modifying components, ensure:

- [ ] Uses semantic color tokens (not hard-coded colors)
- [ ] Follows the spacing scale (no arbitrary values)
- [ ] Implements proper focus states
- [ ] Includes hover/active states for interactive elements
- [ ] Has appropriate ARIA labels
- [ ] Supports keyboard navigation
- [ ] Uses the correct border radius from the scale
- [ ] Applies shadows from the elevation system
- [ ] Includes loading and error states (if applicable)
- [ ] Has responsive behavior
- [ ] TypeScript types are properly defined

---

## Common Patterns

### Button Pattern

```tsx
// Primary Button
<button
  className="px-6 py-4 bg-primary text-primary-foreground rounded-2xl 
             hover:bg-primary/90 transition-all font-medium shadow-soft 
             disabled:opacity-50 disabled:cursor-not-allowed 
             active:scale-95 focus-visible:ring-2 focus-visible:ring-ring"
  disabled={isDisabled}
  aria-label="Descriptive label"
>
  Button Text
</button>

// Secondary Button
<button
  className="px-6 py-4 bg-card text-foreground border border-border 
             rounded-2xl hover:bg-muted transition-all font-medium 
             shadow-soft disabled:opacity-50 disabled:cursor-not-allowed 
             active:scale-95"
>
  Button Text
</button>

// Destructive Button
<button
  className="px-6 py-4 bg-destructive text-destructive-foreground 
             rounded-2xl hover:bg-destructive/90 transition-all 
             font-medium shadow-soft active:scale-95"
>
  Delete
</button>
```

### Card Pattern

```tsx
// Basic Card
<div className="bg-card border border-border rounded-2xl p-5 shadow-soft">
  <h3 className="text-lg font-semibold mb-2">Card Title</h3>
  <p className="text-muted-foreground text-sm">Card content goes here.</p>
</div>

// Elevated Card
<div className="bg-card rounded-2xl p-6 shadow-soft-lg">
  {/* Content */}
</div>

// Interactive Card
<button className="w-full bg-card border border-border rounded-2xl p-5 
                   shadow-soft hover:shadow-soft-lg hover:bg-muted 
                   transition-all text-left">
  {/* Content */}
</button>
```

### Input Pattern

```tsx
// Text Input
<div>
  <label htmlFor="input-id" className="block text-sm font-medium mb-2">
    Label Text
  </label>
  <input
    id="input-id"
    type="text"
    className="w-full px-5 py-4 bg-muted border border-input rounded-2xl 
               focus:outline-none focus:ring-2 focus:ring-ring 
               focus:border-transparent disabled:opacity-50 
               disabled:cursor-not-allowed placeholder:text-muted-foreground 
               transition-all"
    placeholder="Placeholder text..."
  />
</div>

// Textarea
<textarea
  className="w-full px-5 py-4 bg-muted border border-input rounded-2xl 
             focus:outline-none focus:ring-2 focus:ring-ring 
             focus:border-transparent resize-none placeholder:text-muted-foreground 
             transition-all"
  rows={3}
  placeholder="Enter text..."
/>
```

### Message Bubble Pattern

```tsx
// User Message
<div className="flex justify-end">
  <div className="max-w-[85%] p-5 rounded-2xl shadow-soft 
                  bg-primary text-primary-foreground">
    <div className="text-xs font-medium mb-2 opacity-70">You</div>
    <div className="text-[15px] leading-relaxed">{content}</div>
  </div>
</div>

// AI/System Message
<div className="flex justify-start">
  <div className="max-w-[85%] p-5 rounded-2xl shadow-soft 
                  bg-card border border-border">
    <div className="text-xs font-medium mb-2 opacity-70">AI</div>
    <div className="text-[15px] leading-relaxed">{content}</div>
  </div>
</div>
```

### Loading State Pattern

```tsx
// Spinner Dots
<div className="flex items-center space-x-2">
  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
  <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-75"></div>
  <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-150"></div>
</div>

// Skeleton Loader
<div className="animate-pulse">
  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
  <div className="h-4 bg-muted rounded w-1/2"></div>
</div>
```

### Error State Pattern

```tsx
<div className="p-5 rounded-2xl bg-destructive/10 border border-destructive/20 
                shadow-soft">
  <div className="text-destructive font-semibold mb-3 text-sm">
    Error message here
  </div>
  <button
    className="px-4 py-2 text-sm font-medium text-destructive-foreground 
               bg-destructive rounded-xl hover:bg-destructive/90 
               transition-colors shadow-soft"
    onClick={handleRetry}
  >
    Retry
  </button>
</div>
```

---

## Layout Patterns

### Page Container

```tsx
<div className="flex flex-col min-h-screen">
  <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg 
                     border-b border-border">
    {/* Header content */}
  </header>
  
  <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8">
    {/* Main content */}
  </main>
  
  <footer className="fixed bottom-0 left-0 right-0 bg-card/95 
                     backdrop-blur-lg border-t border-border shadow-soft-lg">
    {/* Footer content */}
  </footer>
</div>
```

### Centered Content

```tsx
<div className="max-w-4xl mx-auto px-6">
  {/* Content */}
</div>
```

### Grid Layout

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => (
    <div key={item.id} className="bg-card rounded-2xl p-5 shadow-soft">
      {/* Item content */}
    </div>
  ))}
</div>
```

---

## State Management

### Component States

```tsx
const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

// Render based on state
{state === 'loading' && <LoadingIndicator />}
{state === 'error' && <ErrorMessage />}
{state === 'success' && <SuccessContent />}
```

### Form Validation

```tsx
const [errors, setErrors] = useState<Record<string, string>>({});

<input
  className={cn(
    "w-full px-5 py-4 bg-muted border rounded-2xl",
    errors.fieldName 
      ? "border-destructive focus:ring-destructive" 
      : "border-input focus:ring-ring"
  )}
/>
{errors.fieldName && (
  <p className="text-destructive text-xs mt-1">{errors.fieldName}</p>
)}
```

---

## Accessibility Best Practices

### Focus Management

```tsx
// Auto-focus on mount
const inputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  inputRef.current?.focus();
}, []);

// Trap focus in modal
// Use libraries like @radix-ui/react-dialog or @headlessui/react
```

### Keyboard Shortcuts

```tsx
// Global shortcuts
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleClose();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      handleSearch();
    }
  };

  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);
```

### Screen Reader Announcements

```tsx
// Use aria-live for dynamic content
<div aria-live="polite" aria-atomic="true" className="sr-only">
  {statusMessage}
</div>

// SR-only class utility
<span className="sr-only">Descriptive text for screen readers</span>
```

---

## Performance Optimization

### Lazy Loading

```tsx
const HeavyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<LoadingSpinner />}>
  <HeavyComponent />
</Suspense>
```

### Memoization

```tsx
// Memoize expensive calculations
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

// Memoize callbacks
const handleClick = useCallback(() => {
  doSomething(value);
}, [value]);

// Memoize components
const MemoizedComponent = memo(Component);
```

### Virtual Scrolling

```tsx
// For long lists, consider react-virtual or similar
import { useVirtualizer } from '@tanstack/react-virtual';

const virtualizer = useVirtualizer({
  count: messages.length,
  getScrollElement: () => scrollRef.current,
  estimateSize: () => 100,
});
```

---

## Testing Guidelines

### Component Tests

```tsx
describe('Button', () => {
  it('renders with correct styling', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-primary');
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('shows disabled state', () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
```

### Accessibility Tests

```tsx
import { axe } from 'jest-axe';

it('has no accessibility violations', async () => {
  const { container } = render(<Component />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

---

## Common Mistakes to Avoid

### ❌ Don't
```tsx
// Hard-coded colors
<div className="bg-[#D4FF00]">

// Arbitrary spacing
<div className="px-[23px]">

// Missing focus states
<button className="bg-primary">Click</button>

// No semantic HTML
<div onClick={handleClick}>Submit</div>
```

### ✅ Do
```tsx
// Semantic tokens
<div className="bg-primary">

// Spacing scale
<div className="px-6">

// Proper focus states
<button className="bg-primary focus-visible:ring-2 focus-visible:ring-ring">
  Click
</button>

// Semantic HTML
<button onClick={handleClick}>Submit</button>
```

---

## Version Control

When making changes to components:

1. **Document changes** in commit messages
2. **Update tests** to reflect new behavior
3. **Check accessibility** with automated tools
4. **Test keyboard navigation** manually
5. **Verify responsive behavior** across breakpoints
6. **Review color contrast** if changing colors

---

**Last Updated**: October 2025

