# Project Darpana - Visual Style Guide

## Design System Overview

**The Genius Notebook** aesthetic combines scientific precision with creative inspiration. Every element should feel like it belongs in the private journal of a brilliant scientist - personal yet professional, structured yet creative.

## Color Palette

### Primary Colors
- **Deep Navy**: `#0B1426` - Primary background, representing infinite scientific depth
- **Electric Yellow**: `#FFD93D` - Highlights, inspiration moments, active states
- **Matrix Green**: `#00FF41` - Success states, verified logic, confirmations

### Supporting Colors
- **Soft Navy**: `#1A2332` - Secondary backgrounds, cards, panels
- **Light Navy**: `#2A3441` - Borders, dividers, subtle elements
- **Warm White**: `#F8F9FA` - Primary text, high contrast content
- **Muted White**: `#B8BCC0` - Secondary text, captions, metadata
- **Warning Orange**: `#FF6B35` - Error states, attention needed
- **Info Blue**: `#4A90E2` - Informational content, tips

### Color Usage Rules
- Backgrounds: Always use Deep Navy (`#0B1426`) as base
- Interactive Elements: Electric Yellow (`#FFD93D`) for buttons and highlights
- Success Feedback: Matrix Green (`#00FF41`) for confirmations
- Text: Warm White (`#F8F9FA`) for primary, Muted White (`#B8BCC0`) for secondary
- Never use pure black or white - always use the specified off-whites and navys

## Typography

### Primary Font Stack
```css
font-family: 'Patrick Hand', 'Caveat', 'Kalam', cursive;
```

### Font Hierarchy
- **Hero Headlines**: Patrick Hand, 3.5rem, Electric Yellow
- **Section Headers**: Patrick Hand, 2.5rem, Warm White
- **Subsection Headers**: Patrick Hand, 1.8rem, Muted White
- **Body Text**: Patrick Hand, 1.1rem, Warm White
- **Captions**: Caveat, 0.9rem, Muted White
- **Code/Math**: 'Courier New', monospace, Matrix Green

### Typography Rules
- Always use Patrick Hand for headings and primary content
- Maintain 1.6 line-height for body text
- Use 1.2 letter-spacing for headlines
- Never use bold weights - rely on color and size for hierarchy
- Handwritten style should feel natural, not overly perfect

## Visual Effects

### Background Effects
- **Graph Paper Pattern**: Subtle grid using CSS repeating-linear-gradient
- **Mathematical Watermarks**: Faded equations in background using low opacity
- **Particle Systems**: Floating dots representing atoms or data points
- **Gradient Overlays**: Subtle navy-to-navy gradients for depth

### Animation Effects
- **Smooth Transitions**: 300ms ease-in-out for all state changes
- **Hover Animations**: Gentle lift (translateY(-2px)) with shadow increase
- **Loading States**: Hand-drawn style progress indicators
- **Success Feedback**: Gentle glow pulse in Matrix Green

### Interactive Elements
- **Buttons**: Sketched appearance with irregular borders
- **Cards**: Subtle shadow with hand-drawn border effect
- **Inputs**: Handwritten-style borders with yellow focus states
- **Icons**: Sketch-style illustrations with slight imperfections

## Component Specifications

### Button Styles
```css
/* Primary Button */
background: #FFD93D;
border: 2px solid #FFD93D;
border-radius: 8px;
box-shadow: 0 4px 8px rgba(255, 217, 61, 0.3);
transform: rotate(-0.5deg); /* Subtle hand-drawn feel */

/* Hover State */
transform: translateY(-2px) rotate(-0.5deg);
box-shadow: 0 6px 12px rgba(255, 217, 61, 0.4);

/* Active State */
background: #00FF41;
border-color: #00FF41;
```

### Card Styles
```css
/* Base Card */
background: #1A2332;
border: 1px solid #2A3441;
border-radius: 12px;
box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
position: relative;

/* Hand-drawn border effect */
&::before {
  content: '';
  position: absolute;
  top: -1px;
  left: -1px;
  right: -1px;
  bottom: -1px;
  border: 1px solid #FFD93D;
  border-radius: 12px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

/* Hover State */
&:hover::before {
  opacity: 0.3;
}
```

### Input Styles
```css
/* Base Input */
background: #1A2332;
border: 2px solid #2A3441;
border-radius: 8px;
color: #F8F9FA;
font-family: 'Patrick Hand', cursive;

/* Focus State */
border-color: #FFD93D;
box-shadow: 0 0 0 3px rgba(255, 217, 61, 0.1);
```

## Layout Specifications

### Grid System
- **Container Max Width**: 1200px
- **Grid Columns**: 12-column flexible grid
- **Gutters**: 24px between columns
- **Breakpoints**: 
  - Mobile: 320px - 768px
  - Tablet: 768px - 1024px
  - Desktop: 1024px+

### Spacing Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px

### Component Spacing
- **Section Padding**: 3xl (64px) vertical, lg (24px) horizontal
- **Card Padding**: xl (32px) all sides
- **Button Padding**: md (16px) vertical, lg (24px) horizontal
- **Text Margins**: lg (24px) between paragraphs

## Iconography

### Icon Style
- **Design**: Hand-drawn, sketch-style appearance
- **Weight**: 2px stroke width
- **Color**: Electric Yellow for active, Muted White for inactive
- **Size**: 24px standard, 32px for feature icons
- **Animation**: Subtle bounce on hover

### Icon Usage
- **DRISTI**: Eye symbol with mathematical elements
- **SIDDHANTA**: Brain with logic gates and connections
- **SAMVAD**: Speech bubble with language symbols
- **Navigation**: Simple, recognizable symbols
- **Status**: Checkmarks, arrows, and indicators

## Responsive Behavior

### Mobile Adaptations
- **Typography**: Scale down by 0.8x on mobile
- **Spacing**: Reduce padding by 50% on small screens
- **Touch Targets**: Minimum 44px for all interactive elements
- **Navigation**: Collapsible menu with hamburger icon

### Tablet Adaptations
- **Layout**: Two-column layouts where appropriate
- **Cards**: Maintain full padding and spacing
- **Typography**: Slight reduction in headline sizes

### Desktop Enhancements
- **Hover Effects**: Full animation suite available
- **Cursor Styles**: Custom cursors for different interactions
- **Keyboard Navigation**: Full accessibility support
- **Multi-column**: Complex layouts with sidebar navigation

## Accessibility Standards

### Color Contrast
- **Primary Text**: 4.5:1 minimum contrast ratio
- **Secondary Text**: 3:1 minimum contrast ratio
- **Interactive Elements**: 3:1 minimum contrast ratio
- **Focus Indicators**: High contrast outlines

### Motion Preferences
- **Reduced Motion**: Respect user preferences
- **Alternative Indicators**: Non-motion feedback options
- **Essential Animations**: Only for critical state changes

This style guide ensures consistency across all Project Darpana interfaces while maintaining the personal, scientific notebook aesthetic that makes students feel like they're collaborating with a brilliant research partner.