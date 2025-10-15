# Waste Segregation App - Design Guidelines

## Design Approach
**Selected Approach**: Material Design System with Eco-Sustainability Theme

**Justification**: This utility-focused application prioritizes clarity, quick decision-making, and educational value. Material Design provides the strong visual feedback and established patterns needed for a reliable waste classification tool, while the eco-sustainability theme reinforces the environmental mission.

**Key Design Principles**:
- Immediate Visual Clarity: Users should instantly understand classification results
- Trust Through Consistency: Reliable, predictable patterns build user confidence
- Educational Integration: Inform users why items belong to specific categories
- Mobile-First Accessibility: Optimized for smartphone camera usage

---

## Core Design Elements

### A. Color Palette

**Primary Colors (Eco-Green Theme)**:
- Primary Green: 142 71% 45% (forest green for primary actions, headers)
- Primary Dark: 142 71% 35% (darker green for hover states)
- Background Light: 0 0% 98% (off-white for light mode)
- Background Dark: 220 15% 12% (charcoal for dark mode)

**Category-Specific Colors** (High contrast for instant recognition):
- Dry Waste: 35 85% 55% (warm orange)
- Wet Waste: 25 85% 50% (earthy brown)
- Recyclable: 210 80% 55% (sky blue)

**Semantic Colors**:
- Success: 142 71% 45% (matches primary)
- Warning: 45 95% 55% (golden yellow)
- Error: 0 72% 51% (red)
- Info: 210 80% 55% (blue)

**Dark Mode Adjustments**:
- Reduce saturation by 20% for all category colors
- Backgrounds: 220 15% 12% (main), 220 13% 18% (cards)
- Text: 0 0% 95% (primary), 0 0% 70% (secondary)

### B. Typography

**Font Families**:
- Primary: 'Inter' (Google Fonts) - Clean, modern sans-serif for all UI text
- Accent: 'Space Grotesk' (Google Fonts) - For category labels and headers

**Type Scale**:
- Hero/Display: 600 weight, 2.5rem (mobile) / 3.5rem (desktop)
- H1/Page Title: 600 weight, 2rem
- H2/Section: 600 weight, 1.5rem
- H3/Card Title: 600 weight, 1.25rem
- Body Large: 400 weight, 1.125rem
- Body Regular: 400 weight, 1rem
- Caption/Meta: 400 weight, 0.875rem
- Button Text: 500 weight, 1rem

**Line Heights**: 1.5 for body text, 1.2 for headings

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 (e.g., p-4, m-8, gap-6)

**Grid Structure**:
- Container: max-w-7xl with px-4 (mobile), px-6 (tablet), px-8 (desktop)
- Main content area: max-w-4xl for camera and results
- Sidebar/History: w-80 (desktop only, stack on mobile)

**Responsive Breakpoints**:
- Mobile: base (single column)
- Tablet: md: (768px, introduce 2-column for history grid)
- Desktop: lg: (1024px, full layout with sidebar)

**Section Padding**: py-12 (mobile), py-16 (tablet), py-20 (desktop)

### D. Component Library

**1. Camera Interface**:
- Full-width card with rounded-2xl corners, shadow-lg
- 16:9 aspect ratio video preview with rounded-xl inner radius
- Capture button: Large circular (w-16 h-16), primary green, bottom-center positioning with mb-6
- Upload alternative: Dashed border outline, drag-and-drop zone with icon + text

**2. Classification Results Card**:
- Large card: bg-white dark:bg-gray-800, rounded-2xl, p-6, shadow-xl
- Category badge: Uppercase text, px-4 py-2, rounded-full, category-specific background color with white text
- Confidence indicator: Horizontal bar with rounded-full ends showing percentage
- Item name: H2 typography, mb-4
- Educational panel: bg-gray-50 dark:bg-gray-700/50, rounded-xl, p-4, mt-4

**3. Navigation**:
- Top bar: Sticky header, backdrop-blur-md, border-b, h-16
- Logo/Title: Left-aligned with leaf icon, Space Grotesk font
- Navigation links: Right-aligned, hover:text-primary-green transition

**4. History Log**:
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-4
- History cards: Compact, rounded-lg, p-4, hover:shadow-md transition
- Thumbnail: w-20 h-20 rounded-lg object-cover
- Mini category badge: Small rounded pill with category color
- Timestamp: Caption size, text-gray-500

**5. Forms & Inputs** (if needed for settings):
- Input fields: rounded-lg, border-2, focus:border-primary-green, px-4 py-2.5
- Consistent dark mode: bg-gray-800, border-gray-600, text-white

**6. Buttons**:
- Primary: bg-primary-green, text-white, px-6 py-3, rounded-lg, font-medium, hover:bg-primary-dark
- Secondary: bg-gray-200 dark:bg-gray-700, text-gray-900 dark:text-white
- Icon buttons: Square or circular, p-2 or p-3, subtle hover background

**7. Educational Info Panel**:
- Accordion or expandable section: border-l-4 with category color border
- Icon + title + collapsible content
- List items with checkmark icons for disposal instructions

**8. Data Display**:
- Stats cards: Grid of rounded-xl cards showing total scans, items recycled, etc.
- Category breakdown: Donut chart or horizontal bars with category colors

### E. Animations

**Minimal, Purposeful Animations**:
- Camera capture: Brief flash effect (opacity pulse, 200ms)
- Classification result: Fade-in + slide-up (300ms ease-out)
- Category badge: Scale-in (200ms spring)
- Button hovers: Subtle scale (1.02) and shadow increase (150ms)
- Loading states: Pulsing skeleton or spinner in primary green

**No continuous animations** - keep interface calm and focused

---

## Images

**Hero Section Image**: 
- Show hands holding recyclable items or sorted waste bins
- Overlay with semi-transparent gradient (green-to-transparent)
- Image placement: Full-width hero, h-96 (mobile) / h-[500px] (desktop)
- Style: Bright, optimistic, eco-friendly photography

**Educational Icons**:
- Category icons: Simple, bold line icons (leaf for recyclable, droplet for wet, package for dry)
- Size: w-12 h-12 for category display, w-6 h-6 for compact views
- Use Heroicons or Material Icons via CDN

**Placeholder States**:
- Empty camera: Icon + "Tap to scan" text centered
- No history: Illustration of empty state with encouraging message

---

## Page Structure

**Main Application Layout**:
1. **Header** (h-16, sticky): Logo, navigation links, theme toggle
2. **Hero/Camera Section** (py-20): Camera interface with prominent "Scan Waste" heading
3. **Results Display** (conditional): Large classification card with educational panel
4. **Stats Overview** (py-16): 3-column grid of total scans, items classified, environmental impact
5. **History Section** (py-20): "Recent Scans" heading + grid of history cards
6. **Footer** (py-12): Links, environmental tips, copyright

**Mobile Adaptations**:
- Stack all sections vertically
- Full-width camera interface
- Single-column history grid
- Collapsible educational panels

---

## Accessibility & Dark Mode

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Category colors adjusted in dark mode for readability
- Focus indicators: 2px solid ring in primary green
- Camera permissions: Clear messaging if denied
- Consistent dark mode across all inputs, cards, and backgrounds