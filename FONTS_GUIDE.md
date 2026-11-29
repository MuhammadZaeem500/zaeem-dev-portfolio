# 🔤 Google Fonts Integration Guide

## Fonts Applied

Your project now includes 6 Google Fonts optimized with Next.js Font API:

### 1. **Space Grotesk** (Default)
- **CSS Variable**: `var(--font-space-grotesk)`
- **Tailwind Class**: `font-space-grotesk`
- **Weights**: 300, 400, 500, 600, 700
- **Usage**: Main body text, navigation

### 2. **Cairo Play**
- **CSS Variable**: `var(--font-cairo-play)`
- **Tailwind Class**: `font-cairo-play`
- **Weights**: 200-1000 (variable)
- **Usage**: Headings, display text, creative elements

### 3. **Montserrat**
- **CSS Variable**: `var(--font-montserrat)`
- **Tailwind Class**: `font-montserrat`
- **Weights**: 100-900 (normal & italic)
- **Usage**: Body text, secondary content

### 4. **Montserrat Alternates**
- **CSS Variable**: `var(--font-montserrat-alternates)`
- **Tailwind Class**: `font-montserrat-alternates`
- **Weights**: 100-900 (normal & italic)
- **Usage**: Accent text, navigation, special elements

### 5. **Rubik Storm**
- **CSS Variable**: `var(--font-rubik-storm)`
- **Tailwind Class**: `font-rubik-storm`
- **Weights**: Single weight (display only)
- **Usage**: Large headlines, decorative text

### 6. **Science Gothic**
- **CSS Variable**: `var(--font-science-gothic)`
- **Tailwind Class**: `font-science-gothic`
- **Weights**: 100-900 (variable)
- **Usage**: Tech elements, modern headings

---

## How to Use

### Method 1: Tailwind Classes (Recommended)
```jsx
<h1 className="font-cairo-play text-4xl font-bold">
  Amazing Heading
</h1>

<p className="font-montserrat text-base">
  Beautiful body text
</p>
```

### Method 2: CSS Variables
```jsx
<h2 style={{ fontFamily: "var(--font-cairo-play)" }}>
  Heading Text
</h2>
```

---

## Recommended Font Pairing

H1 (Main Title): Cairo Play 700 or Rubik Storm
H2 (Section): Cairo Play 600 or Science Gothic 700
H3 (Subsection): Montserrat Alternates 600
Body Text: Space Grotesk 400 or Montserrat 400
Navigation: Montserrat Alternates 500

---

## Performance Benefits

✅ Next.js Font Optimization - Self-hosted fonts
✅ CSS Variables - Easy global font changes
✅ Tailwind Integration - Full utility support
✅ No FOUT - Flash of unstyled text prevented
✅ Preload Optimized - Automatic optimization

---

## Available Tailwind Classes

font-space-grotesk (Default)
font-cairo-play (Display)
font-montserrat (Body)
font-montserrat-alternates (Accent)
font-rubik-storm (Headline)
font-science-gothic (Tech)

---

## Tips & Best Practices

✅ Use Cairo Play for important headings
✅ Use Space Grotesk for general body text  
✅ Use Rubik Storm sparingly for impact
✅ Use Science Gothic for tech content
✅ Stick to 2-3 fonts max for consistency

❌ Don't sacrifice readability for style
❌ Don't use decorative fonts for body text

---

## Summary

Your portfolio now has 6 beautiful Google Fonts optimized for performance! 

🚀 Ready to create beautiful typography!
