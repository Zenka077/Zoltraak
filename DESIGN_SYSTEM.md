# Zoltraak Design System

## Overview

Zoltraak has been redesigned as a premium, modern video sharing platform with a sophisticated dark theme, glassmorphism effects, smooth micro-interactions, and a vibrant accent color palette.

## Color Palette

### Primary Colors
- **Background**: `#0f172a` - Deep space blue (base for entire interface)
- **Foreground**: `#f8fafc` - Off-white text (high contrast)

### Accent Colors
- **Primary (Violet)**: `#8b5cf6` - Main brand color for buttons and highlights
- **Secondary (Cyan)**: `#06b6d4` - Secondary accent for accents
- **Accent (Pink)**: `#ec4899` - Tertiary accent for special highlights (likes, hearts)

### Neutral Colors
- **Card Background**: `#1e2952` - Slightly lighter than background for card surfaces
- **Border**: `#334155` - Subtle borders for separation
- **Muted**: `#647d8f` - Secondary text and disabled states
- **Muted Foreground**: `#e2e8f0` - Lower contrast text

## Typography

- **Font Stack**: Geist Sans (primary), Geist Mono (code)
- **Font Weights**: 400 (regular), 600 (semibold), 700 (bold), 900 (black)

### Text Hierarchy
- **H1 (Hero)**: `text-5xl sm:text-6xl font-black` - Main headings
- **H2 (Section)**: `text-3xl sm:text-4xl font-black` - Section titles
- **H3 (Subsection)**: `text-xl font-bold` - Subsection titles
- **Body**: `text-base font-medium` - Default text
- **Small**: `text-sm font-medium` - Secondary information
- **Tiny**: `text-xs font-semibold` - Metadata

## Component System

### Buttons

#### `.btn-primary`
- Gradient background (violet to darker violet)
- Full-width on mobile, auto on desktop
- Hover effect: elevation and shadow increase
- Active state: scale down (95%)
- Used for: Main actions, CTAs, signup/login

#### `.btn-secondary`
- Glassmorphic background with subtle transparency
- Border with slate-700 color
- Hover effect: background opacity change
- Used for: Secondary actions, navigation

#### `.btn-ghost`
- Transparent background, text-only
- Hover: subtle background tint
- Used for: Tertiary actions, logout

### Cards

#### `.glass-card`
- Background: `bg-slate-900/40` with `backdrop-blur-md`
- Border: `border border-slate-800/50`
- Rounded: `rounded-xl`
- Shadow: `shadow-lg` with hover to `shadow-xl`
- Used for: Content containers, modals, sections

#### `.video-card`
- Aspect ratio: 16:9
- Overlay gradient on hover
- Play button appears on hover with animation
- Badges for metadata (views, time)

### Badges

#### `.badge-primary` (Violet)
- `bg-violet-600/20 border border-violet-600/30 text-violet-300`
- Used for: Primary metadata, feature tags

#### `.badge-secondary` (Cyan)
- `bg-cyan-600/20 border border-cyan-600/30 text-cyan-300`
- Used for: Secondary metadata, stats

#### `.badge-success` (Emerald)
- `bg-emerald-600/20 border border-emerald-600/30 text-emerald-300`
- Used for: Success states, online status

### Forms

#### `.input-premium`
- Background: `bg-slate-900/50`
- Border: `border border-slate-800`
- Focus: `border-violet-600 ring-2 ring-violet-600/30`
- Placeholder: `placeholder-slate-500`
- Used for: All text inputs, searches

## Animations & Effects

### Keyframe Animations

#### `@keyframes shimmer`
- Smooth loading skeleton animation
- Used with `.animate-shimmer` class

#### `@keyframes float`
- Gentle up/down floating motion
- Used with `.animate-float` class

#### `@keyframes pulse-glow`
- Violet glow effect that pulses
- Used with `.animate-pulse-glow` class for special elements

#### `@keyframes heart-pop`
- Heart particles burst animation on like
- Used with `.animate-heart-pop` class
- Particles scale up and fade out

### Transition Classes
- All interactive elements use `transition-all duration-300`
- Hover states have smooth 300ms animations

## Micro-Interactions

### Video Cards
- **Hover**: Scale video thumbnail up 10%, overlay appears, play button fades in
- **Duration**: 500ms for smooth zoom effect

### Like Button
- **Animation**: Heart icon scales up when liked
- **Particles**: 5 heart particles burst out on first like
- **Color**: Transitions to pink when liked
- **Ripple**: Heart pop animation with 0.6s duration

### Form Inputs
- **Focus**: Ring appears with violet accent
- **Label**: Subtle color change on focus

### Buttons
- **Hover**: Shadow increases, gradient color shifts lighter
- **Active**: Scale down to 95% (press effect)
- **Disabled**: Opacity 50%, cursor not-allowed

## Layout System

### Spacing Scale
- **xs**: 0.25rem
- **sm**: 0.5rem
- **md**: 1rem
- **lg**: 1.5rem
- **xl**: 2rem
- **2xl**: 3rem

### Responsive Breakpoints
- **Mobile First**: Base styles mobile (single column)
- **sm (640px)**: Two columns, wider elements
- **md (768px)**: Three columns, tablet layout
- **lg (1024px)**: Full grid, desktop features
- **xl (1280px)**: Extended features, sidebars

### Grid Layouts
- **Video Grid**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- **Category Grid**: `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3`
- **User/Creator Grid**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`

## Pages & Components

### Pages Redesigned

#### Home Page (`/`)
- Hero section with gradient text and badge
- Stats cards showing platform metrics
- Category browse grid with emoji icons
- Trending section with CTA
- Mobile-first responsive layout

#### Login Page (`/auth/login`)
- Centered card with rounded corners
- Glassmorphic background
- Dark themed form inputs
- Divider with "or" separator
- Secondary action card for signup

#### Register Page (`/auth/register`)
- Same design as login page
- Additional password confirmation field
- Helper text for form requirements
- Link to login from secondary card

#### Search Page (`/app/search`)
- Tab navigation with accent underlines
- Sort dropdown with custom styling
- Gradient results header
- Tab badges showing result counts
- Video grid and creator cards

### Components

#### Navbar
- Sticky positioning with glassmorphic background
- Gradient text logo
- Search input with premium styling
- Avatar with gradient background (when logged in)
- Responsive button layout

#### VideoCard
- 16:9 aspect ratio thumbnail
- Gradient overlay on hover
- Play button centered on overlay
- Creator avatar with ring effect
- Title, likes, and time metadata

#### LikeButton
- Heart icon that fills on click
- Particle effect on first like
- Animated scale up
- Pink coloring when liked

#### HeartParticle
- 5 particles burst on like
- Random spread pattern
- Pop animation fades out

#### SkeletonCard
- Placeholder loading state
- Pulse animation for smooth loading UX
- Matches video card dimensions

#### Toast Notifications
- Fixed bottom-right position
- Glassmorphic styling
- Icons for success/error/info
- Auto-dismiss after 3 seconds

## Design Patterns

### Glassmorphism
Used throughout for:
- Navbar (sticky top)
- Cards and containers
- Input backgrounds
- Modal backgrounds

### Gradient Accents
- Logo uses `gradient-text` (violet → cyan → pink)
- Hero heading uses gradient text
- Buttons use gradient backgrounds
- Avatar uses gradient backgrounds

### Hover Effects
- Cards lift up slightly (`hover:-translate-y-1`)
- Video thumbnails zoom (`hover:scale-110`)
- Borders highlight on hover
- Text links change color

### Empty States
- Emoji illustrations (🚀, 🔍, etc.)
- Clear descriptive text
- CTA buttons for next steps

## Accessibility

- All buttons have proper contrast ratios
- Form inputs have visible focus states
- Icons have semantic SVG markup
- Text hierarchy helps screen reader navigation
- Badge colors are not sole indicators (text + color)
- Loading states announced via skeleton UI

## Performance Optimizations

- Backdrop blur uses `backdrop-blur-md` (limited blur for performance)
- Animations use `will-change` when needed
- Hardware acceleration via `transform`
- Smooth scrolling at OS level

## Dark Mode

- Entire interface designed for dark mode by default
- High contrast text on dark backgrounds
- Reduced blue light with warm accent colors
- Glassmorphism creates depth perception

## Implementation Notes

### CSS Architecture
- Tailwind v4 with custom theme variables
- Semantic design tokens in `:root`
- Custom layer components for consistency
- Global animations in `@keyframes`

### Component Organization
- Functional React components in `components/`
- Page components in `app/`
- Utility functions in `lib/`
- API routes handle backend logic

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS backdrop-filter support required
- CSS Grid and Flexbox support required
- Gradient support required

---

## Future Enhancements

- Desktop notifications for likes/comments
- Keyboard navigation improvements
- High contrast mode variant
- Animation preferences for accessibility
- Custom theme selection
- Animated transitions between pages
