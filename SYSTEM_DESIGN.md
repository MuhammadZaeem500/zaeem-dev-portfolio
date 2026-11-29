# Zaeem Dev Portfolio - Design System & Token Specification

## Overview
A crisp, modern developer editorial aesthetic with intentional contrast, generous spacing, subtle borders, and restrained motion. Let high-quality work and clear technical communication shine.

---

## 1. COLOR TOKENS

### Base Palette
- **Dark Background:** #090B10 — Page background, negative space
- **Surface Elevated:** #10141D — Cards, modals, overlays
- **Hairline Border:** #1E293B (slate-800) — Dividers, structure
- **Text Primary:** #F8FAFC — Headings, active states
- **Text Secondary:** #94A3B8 — Body copy, descriptions
- **Accent Primary:** #60A5FA (blue-400) — CTAs, interactive
- **Accent Hover:** #3B82F6 (blue-500) — Hover intensification

---

## 2. TYPOGRAPHY

### Font Stack
- Display/Headings: Space Grotesk (geometric, modern, readable)
- Body/UI: System sans-serif (-apple-system, Segoe UI, etc.)
- Monospace: Fira Code (for code snippets, timestamps)

### Type Scale (Responsive)
- **Display XL:** 60px desktop / 36px mobile, bold, line-height 1.2 → Hero titles
- **Display L:** 48px / 32px, bold, 1.3 → Section headings (h2)
- **Display M:** 36px / 28px, bold, 1.3 → Card titles
- **Body L:** 18px / 16px, regular, 1.6 → Intro paragraphs
- **Body M:** 16px / 15px, regular, 1.6 → Standard body copy
- **Label S:** 12px / 11px, medium (500), 1.4 → Badges, captions
- **Mono:** 13px / 12px, regular, 1.4 → Code, timestamps

**Guidelines:**
- Max prose width: 720px
- Use `tabular-nums` for dates, metrics
- Use `tracking-tight` for display headings
- Use `tracking-wide` for small badges

---

## 3. SPACING & LAYOUT

### 8px Base Unit Rhythm
- 4px = fine adjustments
- 8px = tight gaps
- 16px = standard padding
- 24px = medium spacing
- 32px = generous spacing
- 48px = large section breaks
- 64px = extra large breathing room

### Section Padding
- Mobile: `px-6 py-16` (24px sides, 64px vertical)
- Desktop: `px-16 py-20` (64px sides, 80px vertical)
- Max-width container: `max-w-6xl` (1152px)

### Responsive Breakpoints
- Mobile: 375–599px (single column)
- Tablet: 600–1023px (2-column, touch-friendly)
- Desktop: 1024px+ (3–4 column layouts)

---

## 4. BORDERS & RADIUS

### Border Radius
- Tight: 2px (`rounded-sm`) — Inputs, fine UI
- Standard: 4px (`rounded`) — Cards, buttons (default)
- Generous: 8px (`rounded-lg`) — Modals
- Extra: 12px (`rounded-xl`) — Feature cards

### Border Styles
- Hairline: 1px solid #1E293B
- Hover: 1px solid #0F172A
- Focus: 2px solid #60A5FA

---

## 5. MOTION & ANIMATION

### Principles
- Purposeful (clarifies flow, not decorative)
- Restrained (300–500ms micro, 500–800ms sections)
- Accessible (respect `prefers-reduced-motion`)
- Easing: `ease-out` entrance, `ease-in` exit

### Standard Durations
- Micro (hover, focus): 150–200ms
- Transition (card, reveal): 300–400ms
- Section entrance (scroll): 500–600ms
- Modal (enter): 300ms + 100ms stagger

### Framer Motion Pattern
```typescript
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}
viewport={{ once: true }}
```

---

## 6. COMPONENT STATES

### Buttons
- Default: `bg-accent-blue text-dark-bg`
- Hover: `bg-blue-500` + subtle `y: -1` lift
- Focus: `ring-2 ring-blue-400`
- Disabled: `opacity-50 cursor-not-allowed`

### Input Fields
- Idle: `bg-dark-bg border border-slate-800`
- Focus: `border-accent-blue ring-1 ring-blue-400/30`
- Error: `border-red-500 ring-1 ring-red-400/30`

### Loading States
- Button: Show spinner, disable, fade text slightly
- Form: Disabled submission, maintain layout height
- Card: Skeleton gradient or opacity pulse

---

## 7. GRID LAYOUTS

### Common Patterns
- **Hero (centered):** `max-w-4xl mx-auto text-center`
- **Two-column:** `grid-cols-1 lg:grid-cols-2 gap-10`
- **Three-column:** `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- **Four-column:** `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4`
- **Flex wrapping:** `flex flex-wrap gap-2 md:gap-4`

---

## 8. ACCESSIBILITY

### Semantic HTML
- `<main>` for primary content
- `<section>` with `id` for navigation anchor
- `<nav>` for navigation menus
- `<article>` for projects (optional)

### Keyboard & ARIA
- All interactive elements focusable
- Visible `focus-visible` indicators
- `aria-label` on icon-only buttons
- `aria-expanded` for toggles (mobile menu)
- `role="dialog"` on modals with `aria-modal="true"`

### Contrast & Touch Targets
- Text Primary on Dark: 20:1 contrast (AAA)
- Minimum touch target: 44px × 44px
- 8px gap minimum around interactive elements

---

## 9. DESIGN PRINCIPLES

✓ **Clarity over decoration** — Every element communicates  
✓ **Intentional contrast** — Strong hierarchy through size, weight, color  
✓ **Editorial focus** — Typography-first, let work shine  
✓ **Mobile-first** — Responsive and touch-friendly  
✓ **Developer aesthetic** — Clean, minimal, respects preferences  

---

## 10. IMPLEMENTATION CHECKLIST

Before shipping any component:
- [ ] Responsive on mobile (375px), tablet (768px), desktop (1024px+)
- [ ] Keyboard navigation works (Tab, Shift+Tab, Enter, Esc)
- [ ] Focus states visible and clear
- [ ] Respects `prefers-reduced-motion` media query
- [ ] Image/media loading states handled
- [ ] Error & success states defined
- [ ] Touch targets minimum 44px
- [ ] Color contrast passes WCAG AA+
- [ ] Semantic HTML used (no div where button belongs)
- [ ] Type scale applied consistently
- [ ] Spacing follows 8px rhythm
- [ ] No horizontal scroll on mobile

