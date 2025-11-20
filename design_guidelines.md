# Design Guidelines: Fitness Appointment Booking Platform

## Design Approach
**Reference-Based Approach** inspired by premium fitness platforms like Mindbody, ClassPass, and Headspace. This wellness booking experience requires trust-building visuals, clear service differentiation, and seamless payment integration.

## Core Design Principles
1. **Trust & Professionalism**: Clean, modern aesthetic that inspires confidence in health services
2. **Visual Impact**: High-quality fitness imagery showcasing transformation and results
3. **Conversion-Focused**: Clear path from browsing → booking → payment
4. **Accessibility**: Easy-to-read information hierarchy for all fitness levels

## Typography
- **Headings**: Inter or Poppins (600-700 weight) for confidence and modernity
- **Body**: Inter or Open Sans (400 weight) for readability
- **Hierarchy**: 
  - Hero/Main Headlines: 3xl to 5xl
  - Section Headers: 2xl to 3xl
  - Feature Titles: xl to 2xl
  - Body Text: base to lg
  - Captions/Labels: sm

## Layout System
**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, gap-6, mb-8, py-12, etc.)

**Container Strategy**:
- Full-width hero with max-w-7xl inner content
- Service sections: max-w-6xl
- Booking form: max-w-4xl centered

## Page Structure

### 1. Hero Section (Full Viewport Impact)
- **Large hero image**: Dynamic fitness action shot (person training, healthy meal prep, or transformation visual)
- **Overlay**: Dark gradient (top-to-bottom) for text legibility
- **Content Positioning**: Left-aligned or centered
- **Primary CTA**: "Book Your Session" with blurred background
- **Trust Indicator**: Small badge/text showing "500+ Transformations" or similar

### 2. Six Key Features Section
**Layout**: 2-column grid (md: 2-col, lg: 3-col), single column on mobile

Each feature card includes:
- **High-quality image** (16:9 ratio) showing the specific benefit (workout session, meal prep, video call setup, etc.)
- **Icon** (optional enhancement from Heroicons)
- **Bold title** from your list (Best Workout Split, etc.)
- **2-3 line description** expanding on the benefit
- **Subtle hover elevation** for interactivity

### 3. Services & Pricing Section
**Layout**: 3-column pricing cards (stack on mobile)

Cards display:
- Service name (Initial Consultation, 90-Day Program, etc.)
- Price prominently displayed
- Bullet list of inclusions
- "Select & Book" CTA button

### 4. Booking Calendar Interface
**Layout**: Two-column split on desktop (calendar left, summary right)

- **Calendar view**: Clean day/week view showing available slots in distinct visual state (green indicators)
- **Selected state**: Clear visual feedback for chosen time
- **Booking summary panel**: Service, date/time, total price
- **Next step**: Clear "Proceed to Payment" CTA

### 5. Payment Section
Integrated Stripe checkout:
- Secure badge/icon
- Order summary card
- Stripe payment form (embedded or modal)
- Trust signals: "Secure payment processing"

### 6. Dashboard (Post-Booking)
- **Upcoming appointments card**: Date, time, service type, video call link
- **Past sessions**: History with completion status
- **Quick actions**: Reschedule, add new booking

## Component Library

### Buttons
- **Primary**: Solid with subtle shadow, rounded-lg
- **Secondary**: Outlined style
- **On Images**: Always include backdrop-blur for readability

### Cards
- Subtle shadow (shadow-sm to shadow-md)
- Rounded corners (rounded-xl)
- Padding: p-6 to p-8
- Hover: slight elevation increase (shadow-lg)

### Forms
- Input fields: border with focus ring, rounded-md, p-3
- Labels: font-medium, mb-2
- Consistent height across all inputs (h-12)

### Navigation
- Sticky header with slight transparency/blur on scroll
- Logo left, main nav center, "Book Now" CTA right
- Mobile: Hamburger menu with slide-in panel

## Images Specification

**Required High-Quality Images** (crystal clear, professional):

1. **Hero Image**: Full-width fitness action shot (personal training session or client transformation moment) - must evoke energy and results
2. **Best Workout Split**: Person performing compound exercises with proper form
3. **Cheapest Diet Plans**: Colorful, appetizing healthy meal prep containers
4. **Effective Diet & Tasty**: Close-up of delicious, nutritious meal
5. **Achieve Goal in 90 Days**: Before/after transformation or progress tracking visual
6. **Live to Live Session**: Trainer and client in active training session
7. **Video Call**: Screen showing virtual consultation in progress with professional setup

All images should be high-resolution (at least 1200px wide), well-lit, and authentic (avoid generic stock photos).

## Animations
**Minimal and purposeful**:
- Smooth scroll to booking sections
- Fade-in for feature cards on scroll (subtle)
- Calendar slot selection feedback (scale or border highlight)
- Payment success confirmation (checkmark animation)

## Accessibility
- Sufficient color contrast for all text
- Focus indicators on all interactive elements
- Proper heading hierarchy (h1 → h6)
- Alt text for all images
- Keyboard navigation for calendar and forms

This comprehensive design creates a premium, trustworthy fitness booking experience that converts visitors into paying clients through clear value communication and streamlined booking flow.