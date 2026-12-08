# Kandle Digital - Design Guidelines

## Brand Positioning
**Kandle Digital** - Premium digital marketing agency serving Kenyan SMEs and global brands. Strategic, results-driven, no fluff. Tone: Confident, editorial, human.

## Design Approach
**Reference-Based**: Draw from Linear's precision, Vercel's sophistication, and Stripe's restraint. Editorial magazine aesthetic with bold typography and purposeful whitespace. Dark-first design with premium accents. Avoid generic SaaS templates, stock dashboards, and AI clichés.

## Color Palette
- **Primary Background**: Deep Charcoal (#0F172A)
- **Accent/CTA**: Warm Amber (#F59E0B)
- **Hover Accent**: Soft Orange (#FB923C)
- **Page Background**: Off White (#F9FAFB)
- **Body Text**: Cool Gray (#475569)

## Typography System
**Font Family**: Plus Jakarta Sans (Google Fonts)

**Hierarchy**:
- **Hero Headlines**: text-5xl md:text-6xl lg:text-7xl, font-extrabold, leading-tight, line breaks for editorial rhythm
- **Section Headlines**: text-3xl md:text-4xl lg:text-5xl, font-bold
- **Subheadlines**: text-xl md:text-2xl, font-medium, leading-relaxed
- **Body Text**: text-base md:text-lg, font-normal, leading-relaxed
- **Small Text**: text-sm, font-medium

**Style Notes**: Strong contrast between weights (400/700/800), generous line-height, left-aligned for editorial feel.

## Layout & Spacing System
**Container**: max-w-7xl mx-auto px-6 md:px-8

**Spacing Primitives** (Tailwind units): 4, 8, 12, 16, 20, 24, 32
- Section padding: py-20 md:py-32
- Component spacing: space-y-8 to space-y-16
- Grid gaps: gap-8 to gap-12
- Card padding: p-8 to p-12

**Grid System**:
- Services: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Trust Points: grid grid-cols-1 md:grid-cols-2
- Case Studies: Single column with featured imagery

## Component Library

### Navigation
**Desktop**: Fixed top, backdrop-blur-md, border-b border-charcoal/20
- Logo: Left-aligned, height 40-48px, integrated with amber accent mark
- Menu: Right-aligned, text-sm font-medium, hover:text-amber underline transition
- CTA Button: Amber background, charcoal text, rounded-md, px-6 py-3

**Mobile**: Slide-in menu, charcoal background, full-height

### Buttons
- **Primary**: Amber bg, charcoal text, px-8 py-4, rounded-md, font-bold, text-base
- **On Images**: Add backdrop-blur-sm bg-charcoal/80, no hover effects (button handles own states)
- **Secondary**: Text-only with underline decoration-amber decoration-2, hover:decoration-soft-orange
- **Hover State**: bg-soft-orange for primary buttons

### Cards
- **Service Cards**: White bg, border border-gray-200, rounded-lg, p-8, hover:border-amber transition
- **Icon Container**: w-12 h-12, rounded-lg, bg-charcoal, flex items-center justify-center
- **Trust Cards**: Minimal borders, checkmark icons (amber), outcome-focused copy

### Forms (Contact/Lead Gen)
- Input fields: border border-gray-300, rounded-md, px-4 py-3, focus:border-amber
- Labels: text-sm font-medium mb-2
- Submit: Primary button style

## Page Structure

### Hero Section (Dark Theme)
**Layout**: Left-aligned editorial, min-h-screen flex items-center
- **Headline**: "Less Noise.<br/>More Results." - Broken into 2-3 lines, oversized typography
- **Subheadline**: 2-3 sentence story-style copy, max-w-2xl, leading-relaxed
- **CTAs**: Primary "Get a Free Growth Plan" + Secondary "See Our Services"
- **Background**: Hero image (see Images section)

### About Section (Light Background)
Single-column, max-w-4xl, story-style narrative. Include "Why Kenyan Brands Choose Us" subsection with 3 key differentiators in horizontal cards.

### Services Section (Dark Background)
3-column grid on desktop. Each service card:
- Icon (amber on charcoal)
- Service name (text-2xl font-bold)
- One-line outcome-based description
- "Learn More" link with underline

Services: SEO & Content Strategy, Paid Advertising (Google/Meta), Social Media Management, Analytics & Reporting

### Trust Section (Light Background)
2-column grid:
- **Left**: "Built for Kenyan Businesses" with MPESA-friendly, local payment, WhatsApp integration trust points
- **Right**: Quick stats or client logos grid

### Case Studies/Results Section (Dark Background)
Featured case study cards with:
- Client industry tag
- Problem/Solution/Results format
- Metrics highlighting (text-4xl font-bold amber)
- Full-bleed imagery or abstract visual treatment

### CTA Section (Amber Background)
Centered, py-20
- Headline: "Ready to Grow Your Brand?"
- Subtext: "Get a free growth plan tailored to your business"
- Primary CTA button (charcoal bg, amber text - inverted)

### Footer (Dark Background)
3-column grid:
- **Left**: Logo + tagline
- **Middle**: Quick links (Services, About, Contact)
- **Bottom**: WhatsApp & Email emphasis, Nairobi address, social links

## Images

**Hero Section**: Large hero image (abstract business/growth visual, Kenyan context preferred) with dark overlay (bg-charcoal/70). Image should be professional, high-quality, avoid stock clichés. Consider: Nairobi skyline at dusk, modern office collaboration, or abstract geometric patterns.

**Case Studies**: Real project screenshots or abstract visual representations. Each case study includes 1-2 supporting images.

**About Section**: Optional team photo or office environment shot - authentic, not stock.

## Animations
**Minimal & Purposeful**:
- Fade-in on scroll for section reveals (opacity + translate-y)
- Underline expand on link hover (scale-x transform-origin-left)
- Card border color transition on hover (duration-300)
- Button background color transition (duration-200)
- NO floating, bouncing, or excessive motion

## Critical Guidelines

**Do**:
- Use hero image with dark overlay for depth
- Implement blurred backgrounds for buttons on images
- Create strong typographic hierarchy with line breaks
- Use abstract shapes or real business imagery
- Emphasize WhatsApp integration for Kenyan market
- Write outcome-based, jargon-free copy
- Maintain generous whitespace (py-20 to py-32)

**Don't**:
- Use stock dashboards or generic tech visuals
- Add floating cards or badge elements
- Overuse gradients or effects
- Include AI-looking layouts or buzzwords
- Create playful or overly techy aesthetics
- Mark anything as "optional" - commit to comprehensive design

**Performance**: Use CDN for Plus Jakarta Sans, Heroicons for icons, optimize images with WebP format where possible.