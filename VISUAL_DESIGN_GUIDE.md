# Zoltraak Visual Design Guide

## Design Philosophy

Zoltraak is designed as a **premium, modern video sharing platform** that competes with industry leaders like YouTube and TikTok. Every visual element has been carefully crafted to convey:

- **Premium Quality** - Polished, professional appearance
- **Modern Aesthetic** - Contemporary design patterns
- **Social Connection** - Emphasis on community and creators
- **Delightful Experience** - Smooth animations and interactions

---

## Color System

### Primary Palette

```
Background:   #0f172a  (Deep Space Blue)
Foreground:   #f8fafc  (Off-white)
Primary:      #8b5cf6  (Vibrant Violet)
Secondary:    #06b6d4  (Cyan)
Accent:       #ec4899  (Hot Pink)
```

### Why These Colors?

- **Dark Background**: Reduces eye strain, creates premium feel
- **Violet Primary**: Modern, energetic, associated with creativity
- **Cyan Secondary**: Complements violet, adds visual interest
- **Pink Accent**: Stands out for likes/engagement, delightful
- **High Contrast Text**: Ensures accessibility and readability

### Color Usage Examples

**Buttons & CTAs**
- Primary: Violet gradient buttons
- Secondary: Glass cards with subtle borders
- Hover: Color shift to lighter shade

**Badges & Tags**
- Violet badge: Primary metadata
- Cyan badge: Secondary info/stats
- Emerald badge: Success states

**Interactive Elements**
- Like button: Pink when active
- Follow button: Violet primary
- Hover states: Lighter shade + shadow lift

---

## Typography

### Font Selection

- **Typeface**: Geist Sans (built-in Next.js font)
- **Weights**: 400, 500, 600, 700, 900
- **Key Feature**: Geometric, modern sans-serif

### Type Scale

| Usage | Size | Weight | Line Height |
|-------|------|--------|-------------|
| H1 (Hero) | 3rem - 4rem | 900 | 1.2 |
| H2 (Section) | 1.875rem - 2.25rem | 900 | 1.3 |
| H3 (Subsection) | 1.25rem | 700 | 1.4 |
| Body | 1rem | 500 | 1.5 |
| Small | 0.875rem | 600 | 1.4 |
| Tiny | 0.75rem | 600 | 1.3 |

### Typography Examples

```
Heading (Gradient):    "Share Your Story"
Subheading (Bold):     "Browse Categories"
Body (Regular):        "Create, discover, and connect..."
Label (Semibold):      "Email or Username"
Helper (Small):        "3-20 characters only"
```

---

## Component Specifications

### Buttons

#### Primary Button (`.btn-primary`)
```
Background:    Gradient (violet-600 → violet-700)
Text:          White, semibold
Padding:       12px 24px
Border Radius: 8px
Hover:         Lighter gradient + shadow increase
Active:        Scale 95%
```

**Usage**: Main CTAs, signup, login

#### Secondary Button (`.btn-secondary`)
```
Background:    Glassmorphic (slate-800/80 + backdrop-blur)
Border:        slate-700
Text:          slate-100
Hover:         opacity increase
```

**Usage**: Secondary actions, navigation

#### Ghost Button (`.btn-ghost`)
```
Background:    Transparent
Text:          slate-100
Hover:         bg-slate-800/50
```

**Usage**: Tertiary actions, logout

### Cards

#### Glass Card (`.glass-card`)
```
Background:    slate-900/40 + backdrop-blur-md
Border:        border-slate-800/50
Border Radius: 12px
Shadow:        lg → hover:xl
Transition:    all 300ms
```

**Usage**: Containers, modals, sections

#### Video Card (`.video-card`)
```
Aspect Ratio:  16:9
Overlay:       Gradient (transparent → black)
Play Button:   Centered violet circle
Hover Effect:  Zoom 110%, overlay fade in
Duration:      500ms
```

**Usage**: Video thumbnails in grids

### Badges

#### Primary Badge (`.badge-primary`)
```
Background:    violet-600/20
Border:        violet-600/30
Text:          violet-300
Font Size:     12px
Padding:       6px 12px
Border Radius: 9999px (pill)
```

#### Secondary Badge (`.badge-secondary`)
```
Background:    cyan-600/20
Border:        cyan-600/30
Text:          cyan-300
```

#### Success Badge (`.badge-success`)
```
Background:    emerald-600/20
Border:        emerald-600/30
Text:          emerald-300
```

### Forms

#### Input (`.input-premium`)
```
Background:    slate-900/50
Border:        border-slate-800
Text:          slate-100
Placeholder:   slate-500
Focus:         border-violet-600 + ring-violet-600/30
Border Radius: 8px
Padding:       10px 16px
```

**Usage**: Text input, search, textarea

---

## Layouts

### Hero Section
```
Padding:       64px 16px (mobile) → 96px 32px (desktop)
Max Width:     1280px centered
Alignment:     Center text
Content:
  - Badge (small, top)
  - H1 heading (gradient text)
  - P description
  - Buttons (2 CTAs)
```

### Grid Layouts
```
Video Grid:         grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
Category Grid:      grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3
Creator Grid:       grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
```

### Section Structure
```
Padding:       64px 16px
Border:        border-t border-slate-800
Max Width:     1280px centered
Structure:
  - H2 heading
  - P subtitle
  - Content grid
```

---

## Micro-Interactions

### Hover States

**Cards**
- Lift up: `hover:-translate-y-1`
- Shadow increase: `hover:shadow-xl`
- Border highlight: `hover:border-violet-500/50`

**Video Thumbnails**
- Zoom: `scale-110`
- Overlay fade: Opacity 0 → 100%
- Play button: Scale and fade in

**Buttons**
- Shadow: Increase
- Color: Shift lighter
- Duration: 300ms

### Click States

**Buttons**
- Scale: 95% (press effect)
- Instant feedback

**Like Button**
- Heart fills with pink
- Particles burst out (5 hearts)
- Scale animation on button

### Loading States

**Skeleton**
- Gray placeholder boxes
- Pulse animation
- Smooth fade to content

**Toast**
- Slide in from bottom
- Icon + message
- Auto-dismiss after 3s

---

## Spacing & Padding

### Spacing Scale
```
xs:  4px
sm:  8px
md:  16px
lg:  24px
xl:  32px
2xl: 48px
```

### Common Combinations
```
Section Padding:    px-4 sm:px-6 lg:px-8, py-16
Card Padding:       p-6 md:p-8
Button Padding:     px-6 py-2.5
Input Padding:      px-4 py-2.5
```

---

## Animation Timings

### Standard Transitions
- Quick feedback: `duration-200` (navigation)
- Normal interaction: `duration-300` (hover, focus)
- Slow emphasis: `duration-500` (zoom on cards)

### Keyframe Animations
```
Shimmer:       2s infinite (skeleton)
Float:         3s ease-in-out infinite (floating elements)
PulseGlow:     2s ease-in-out infinite (special highlights)
HeartPop:      0.6s ease-out forwards (like particles)
```

---

## Responsive Design

### Mobile-First Approach
```
Base (mobile):  Single column, full width
sm (640px):     Two columns, wider spacing
md (768px):     Three columns, tablet layout
lg (1024px):    Full grid, desktop features
xl (1280px):    Extended features, max-width container
```

### Breakpoint Usage
```
Mobile:    Base styles only
Tablet:    Add sm: prefixed classes
Desktop:   Add lg: prefixed classes
Large:     Add xl: prefixed classes (rare)
```

---

## Visual Hierarchy

### Emphasis Levels

**Level 1 (Primary)**: Gradient text, large bold headings
- Used for: Main CTAs, hero headings

**Level 2 (Secondary)**: Large bold text, violet accents
- Used for: Section headings, important info

**Level 3 (Tertiary)**: Regular text, colored badges
- Used for: Body content, metadata

**Level 4 (Quaternary)**: Small text, muted colors
- Used for: Helpers, timestamps, descriptions

---

## Accessibility

### Contrast Ratios
- Primary text on background: 12.5:1 (AAA)
- Muted text on background: 6.8:1 (AA)
- All interactive elements: 4.5:1 minimum (AA)

### Color Usage
- Never rely on color alone
- Combine with text, icons, or patterns
- Provide sufficient contrast
- Use semantic colors (green=success, red=error)

### Focus States
- Visible ring on focus
- Color change to violet
- Ring opacity 30% for subtlety

### Motion
- Respect `prefers-reduced-motion`
- Animations are supplementary
- Essential info not in animations only

---

## Dark Mode Benefits

✓ Reduces eye strain (ideal for long viewing)
✓ Creates premium, modern aesthetic
✓ Better for video content (less glare)
✓ Saves battery on OLED screens
✓ Improves focus on content

---

## Design System Consistency

### Apply to Every Element
- Color palette
- Typography scale
- Spacing scale
- Animation timings
- Border radius (8px standard, 12px for cards)
- Shadow elevation levels

### Never Break These Rules
- Never use colors outside the palette
- Never mix unrelated fonts
- Never skip consistent spacing
- Never animate too fast or slow
- Never forget accessibility

---

## Future Design Extensions

### Potential Additions
- Animation on page transitions
- Lottie animations for empty states
- Custom icons for categories
- SVG illustrations
- Advanced skeleton variations
- Animated backgrounds
- Floating action buttons
- Expandable sidebars

---

**Document Last Updated**: June 2026
**Design System Version**: 1.0
**Status**: Production Ready ✓
