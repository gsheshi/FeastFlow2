# Foodieland-Inspired Multi-Section Webpage Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern food app designs, particularly the Foodieland gesture-controlled recipe app, with emphasis on warm, appetizing visuals and clean functionality.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Primary Orange: 25 85% 60% (warm, appetite-stimulating brand color)
- Deep Charcoal: 210 15% 20% (text and navigation)
- Cream White: 30 20% 98% (backgrounds and clean surfaces)

**Supporting Colors:**
- Warm Red: 14 75% 55% (accent for CTAs and highlights)
- Fresh Green: 140 50% 45% (success states and healthy indicators)
- Soft Amber: 45 90% 65% (badges and special callouts)

**Dark Mode:**
- Rich Dark: 0 0% 10% (primary background)
- Medium Gray: 0 0% 18% (card backgrounds)
- Brightened Orange: 25 85% 70% (primary for dark mode)

### Typography
- **Headers**: Inter Bold (32px, 24px, 18px for H1, H2, H3)
- **Body Text**: Inter Regular (16px for main content, 14px for labels)
- **UI Elements**: Inter Medium (buttons and navigation)
- Clear hierarchy with generous line spacing (1.6 for body text)

### Layout System
**Tailwind Spacing**: Primary units of 4, 8, 16, and 24 (p-4, m-8, gap-16, py-24)
- Container max-width: 1200px with responsive padding
- 8px baseline grid for consistent vertical rhythm
- Generous whitespace between sections (py-16 to py-24)

## Component Library

### Navigation
- Clean horizontal nav with orange accent on active states
- Mobile hamburger menu with smooth transitions
- Prominent "Order Now" CTA button in primary orange

### Cards
- Recipe cards with rounded corners (12px radius)
- High-quality food photography as hero elements
- Subtle shadows (shadow-lg) for depth
- Rating displays with star icons and cooking time badges

### Buttons
- Primary: Orange background with white text
- Secondary: Transparent with orange border
- Outline buttons on images: Blurred background (backdrop-blur-sm bg-white/20)
- 48px minimum height for touch targets

### Forms
- Clean input fields with subtle borders
- Orange focus states matching brand
- Newsletter signup with inline button layout

## Section Structure

### Hero Section
Large featured food image as background with overlay text and navigation
Central "Discover Recipes" CTA with blurred outline button treatment

### Featured Recipes
Grid layout (3 columns desktop, responsive) showcasing high-quality food photography
Each card includes recipe name, rating, cooking time, and difficulty level

### About Section
Split layout with descriptive text about the cooking experience
Complementary food lifestyle imagery

### Recipe Categories
Visual icon grid with category names
3D-style food illustrations for visual appeal

### Popular Recipes
Horizontal scroll or grid with detailed recipe previews
Prominent ratings and social proof elements

### Newsletter Signup
Subtle section with orange accent and clean input design

### Footer
Organized links, social media icons, and contact information
Maintains brand colors with reduced opacity

## Images
- **Hero Image**: Large, appetizing food photography as main background (full viewport height)
- **Recipe Cards**: High-quality, consistently styled food photos (aspect ratio 4:3)
- **Category Icons**: 3D-style food illustrations or clean line icons
- **About Section**: Lifestyle cooking photography showing hands-on experience
- **Background Elements**: Subtle food-related patterns or textures where appropriate

## Responsive Design
Mobile-first approach with breakpoints at 768px and 1024px
Touch-friendly interfaces with adequate spacing
Simplified navigation and stacked layouts on mobile

## Accessibility
High contrast ratios maintained across all color combinations
Semantic HTML structure with proper heading hierarchy
Alt text for all food photography and decorative elements
Keyboard navigation support for all interactive elements