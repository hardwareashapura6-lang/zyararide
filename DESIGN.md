# Design Brief

## Direction

**ZyaraRide** — Clean, modern mobile ride-hailing experience with blue (#2563EB) as primary accent on white/off-white foundation. Refined minimalism with utilitarian clarity.

## Tone

Accessible, trustworthy efficiency. Smooth rounded corners and subtle shadows convey ease and reliability over brutalist speed.

## Differentiation

Blue-on-white cards with soft shadows and rounded-xl styling create a premium, approachable mobile experience. Card-based layout emphasizes clarity and progression through booking flows.

## Color Palette

| Token       | OKLCH           | Role                                  |
| ----------- | --------------- | ------------------------------------- |
| background  | 0.97 0 0        | Off-white page background             |
| foreground  | 0.15 0 0        | Near-black text for maximum contrast  |
| card        | 1 0 0           | Pure white card surfaces              |
| primary     | 0.525 0.154 258 | Blue CTAs, accents, active states     |
| muted       | 0.88 0.02 264   | Light blue for subtle backgrounds     |
| destructive | 0.58 0.195 29   | Red for error/cancel actions          |
| border      | 0.93 0.01 264   | Subtle light gray card dividers       |
| success     | 0.65 0.15 142   | Green for online driver status        |

## Typography

- **Display**: Space Grotesk — hero headings, ride type labels, status
- **Body**: DM Sans — location inputs, ride details, instructions
- **Scale**: H1 `text-2xl font-bold`, H2 `text-xl font-semibold`, body `text-base`, label `text-sm`

## Elevation & Depth

Subtle shadow hierarchy: `shadow-sm` (1px 3px) on cards, `shadow-md` (4px 12px) on elevated sections, `shadow-2xl` on bottom sheets. White card borders with 1px light gray dividers.

## Structural Zones

| Zone         | Background  | Border                | Notes                           |
| ------------ | ----------- | --------------------- | ------------------------------- |
| Header       | card (1 0)  | border (0.93)         | Title, back button, status      |
| Content      | background  | —                     | Location inputs, ride options   |
| Ride Options | card (1 0)  | border (unselected)   | 2px primary (selected)          |
| CTA Button   | primary     | —                     | Full-width, py-4, shadow-md     |
| Bottom Sheet | card (1 0)  | —                     | rounded-t-3xl, shadow-2xl       |

## Spacing & Rhythm

Mobile-first: 16px padding in cards, 20px gaps between sections, 12px micro-spacing in form groups, consistent 4px baseline grid. Max-w-sm (375px) container.

## Component Patterns

- **Primary Button**: `bg-primary text-white rounded-xl py-4 shadow-md` hover darkens 10%
- **Ride Option Card**: `border-2 border-border rounded-xl`, selected: `border-primary bg-blue-50`
- **Input Field**: `bg-white border border-border rounded-xl p-4`
- **Status Badge**: `rounded-full px-3 py-1 text-xs` (green for online)
- **Bottom Sheet**: `rounded-t-3xl bg-card shadow-2xl p-4`

## Motion

- **Entrance**: Cards fade-in 200ms ease-out on mount
- **Selection**: Ride option card border animates to blue 150ms smooth
- **Hover**: Button brightens slightly, 150ms smooth transition

## Constraints

- Blue primary must maintain 5+ contrast ratio on white
- Rounded-xl (12px) for cards/buttons, rounded-t-3xl (24px) for sheets
- Subtle shadows only — no glows or overlays
- Mobile-first max-w-sm layout, centered

## Signature Detail

Clean white cards with blue accents on soft gray background: modern mobile-first design that prioritizes usability and trust in a transportation context.
