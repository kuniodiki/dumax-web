# DUMAX Web Design System v1

**Project:** DUMAX Web
**Document:** `docs/DESIGN_SYSTEM.md`
**Version:** 1.0
**Status:** Approved working design system for MVP development
**Depends on:** `AGENTS.md`, `docs/BLUEPRINT.md`, `docs/BRAND.md`

---

# 1. Purpose

This document converts the DUMAX digital brand into concrete UI rules for implementation.

It defines:

* design tokens;
* typography;
* spacing;
* grids;
* responsive behavior;
* buttons;
* cards;
* navigation;
* forms;
* dark and light sections;
* imagery;
* icons;
* motion;
* data visualization;
* interaction;
* accessibility.

All production UI should follow these rules unless a documented exception is approved.

---

# 2. Design Principles

Every component should prioritize:

```text
Clarity
Credibility
Operational usefulness
Consistency
Performance
Accessibility
Conversion
```

The interface must feel:

```text
B2B
Technological
Industrial
Precise
Modern
Robust
Professional
```

It must not feel:

```text
Generic WordPress
Gaming
Crypto
Sci-fi
Overdecorated
Template-driven
```

---

# 3. Core Visual Model

The website uses two primary environments:

## DUMAX Dark

Used for:

* Hero sections;
* technology;
* dashboard presentations;
* major CTAs;
* footer;
* selected security sections.

## DUMAX Light

Used for:

* explanations;
* solutions;
* industry content;
* forms;
* case studies;
* FAQs;
* general content.

The site should alternate intentionally between both environments.

---

# 4. Design Tokens

Do not hardcode colors repeatedly inside components.

Use centralized design tokens.

Recommended token names:

```text
--brand-green
--brand-black
--brand-charcoal
--brand-dark-surface

--background
--background-muted
--surface
--surface-dark

--text-primary
--text-secondary
--text-muted
--text-inverse

--border
--border-dark

--success
--warning
--danger
--info
```

---

# 5. Color Palette

## Brand

```text
DUMAX Green
#70F848
```

```text
DUMAX Black
#0C0C0C
```

```text
DUMAX Charcoal
#161719
```

```text
DUMAX Dark Surface
#1C1D20
```

---

# 6. Light Environment

```text
Background
#FFFFFF
```

```text
Background Muted
#F7F8F7
```

```text
Surface
#FFFFFF
```

```text
Surface Secondary
#F1F3F2
```

```text
Text Primary
#171A1D
```

```text
Text Secondary
#475467
```

```text
Text Muted
#667085
```

```text
Border
#E6E8EA
```

---

# 7. Dark Environment

```text
Background Dark
#0C0C0C
```

```text
Surface Dark
#161719
```

```text
Surface Dark Secondary
#1C1D20
```

```text
Text Inverse
#FFFFFF
```

```text
Text Inverse Secondary
rgba(255,255,255,0.72)
```

```text
Border Dark
rgba(255,255,255,0.12)
```

---

# 8. Semantic Colors

Semantic colors are functional UI colors, not brand colors.

```text
Success
#16A34A
```

```text
Warning
#F59E0B
```

```text
Danger
#DC2626
```

```text
Info
#2563EB
```

---

# 9. Green Usage

DUMAX Green is an accent.

Use it for:

* primary CTA;
* active states;
* selected metrics;
* highlighted numbers;
* selected icons;
* links where appropriate;
* map elements;
* focus accents;
* interactive highlights.

Do not use it as:

* a full-page background;
* long body text;
* every icon;
* every border;
* every button.

Recommended visual proportion:

```text
Neutral backgrounds:
70–85%

Neutral secondary surfaces:
10–20%

Green:
5–10%
```

---

# 10. Typography

Primary family:

```text
Roboto
```

Use one typography family throughout MVP.

---

# 11. Font Weights

```text
Regular
400
```

```text
Medium
500
```

```text
Bold
700
```

```text
Black
900
```

Do not introduce additional weights without need.

---

# 12. Typography Scale — Desktop

## Display XL

Use for exceptional homepage marketing moments.

```text
Font size:
72px

Line height:
1.02

Weight:
900

Letter spacing:
-0.035em
```

---

## Display

```text
Font size:
64px

Line height:
1.05

Weight:
900

Letter spacing:
-0.03em
```

---

## H1

```text
Font size:
56px

Line height:
1.08

Weight:
700

Letter spacing:
-0.025em
```

---

## H2

```text
Font size:
44px

Line height:
1.12

Weight:
700

Letter spacing:
-0.02em
```

---

## H3

```text
Font size:
32px

Line height:
1.2

Weight:
700
```

---

## H4

```text
Font size:
24px

Line height:
1.25

Weight:
700
```

---

## Body XL

```text
Font size:
20px

Line height:
1.6

Weight:
400
```

---

## Body Large

```text
Font size:
18px

Line height:
1.6

Weight:
400
```

---

## Body

```text
Font size:
16px

Line height:
1.6

Weight:
400
```

---

## Small

```text
Font size:
14px

Line height:
1.5

Weight:
400
```

---

## Label

```text
Font size:
13px

Line height:
1.4

Weight:
500
```

---

# 13. Typography Scale — Mobile

Do not simply shrink desktop proportionally.

## Display

```text
44px
```

## H1

```text
40px
```

## H2

```text
34px
```

## H3

```text
28px
```

## H4

```text
22px
```

## Body Large

```text
18px
```

## Body

```text
16px
```

Do not use body copy below 16px on core marketing pages.

---

# 14. Text Width

Long-form marketing copy should generally not exceed:

```text
65–72 characters per line
```

Suggested content width:

```text
620–720px
```

Do not stretch paragraphs across full desktop width.

---

# 15. Spacing System

Use a base rhythm of:

```text
4px
```

Recommended scale:

```text
4px
8px
12px
16px
20px
24px
32px
40px
48px
64px
80px
96px
120px
144px
```

Avoid arbitrary values unless a specific visual need exists.

---

# 16. Section Spacing

## Desktop

Standard section:

```text
padding-top: 96px
padding-bottom: 96px
```

Large storytelling section:

```text
120px
```

Hero:

```text
120–160px vertical depending on navigation
```

---

## Tablet

```text
72–96px
```

---

## Mobile

```text
56–72px
```

Do not compress mobile sections excessively.

---

# 17. Container Width

Primary site container:

```text
max-width: 1280px
```

Recommended horizontal padding:

```text
Desktop:
32px

Tablet:
24px

Mobile:
20px
```

For very wide screens, content should remain centered.

Do not let content stretch indefinitely.

---

# 18. Grid System

Primary desktop grid:

```text
12 columns
```

Recommended gap:

```text
24px
```

Tablet:

```text
8 columns
```

Mobile:

```text
4 columns
```

Use CSS Grid where appropriate.

Do not force every component into a grid if Flexbox is simpler.

---

# 19. Breakpoints

Use Tailwind defaults where practical.

Reference:

```text
sm
640px

md
768px

lg
1024px

xl
1280px

2xl
1536px
```

Design should primarily target:

```text
Mobile:
< 768px

Tablet:
768–1023px

Desktop:
>= 1024px
```

---

# 20. Layout Behavior

Desktop content may use:

```text
50 / 50
60 / 40
40 / 60
```

split layouts.

Mobile should generally collapse to one column.

When collapsing:

```text
Message
↓
CTA
↓
Visual
```

unless the visual is essential to understanding the section.

---

# 21. Border Radius

Use moderate rounding.

## Small

```text
6px
```

Examples:

* tags;
* compact controls.

## Medium

```text
10px
```

Examples:

* inputs;
* buttons;
* smaller cards.

## Large

```text
14px
```

Examples:

* standard cards.

## XL

```text
18px
```

Examples:

* major feature containers;
* large dashboard mockups.

Avoid excessively rounded pill-like containers throughout the site.

---

# 22. Shadows

Use shadows sparingly.

## Shadow Small

For:

* dropdowns;
* small floating UI.

## Shadow Medium

For:

* forms;
* cards that need elevation.

## Shadow Large

Only for:

* major mockups;
* floating dashboard windows.

Most cards should rely on borders and contrast rather than strong shadows.

---

# 23. Buttons

Required variants:

```text
Primary
Secondary
Dark
Ghost
Link
```

---

# 24. Primary Button

Preferred default:

```text
Background:
DUMAX Green

Text:
#0C0C0C

Font:
Roboto Medium

Radius:
10px
```

Minimum desktop height:

```text
48px
```

Recommended horizontal padding:

```text
22–26px
```

Hover:

* slightly darken or reduce brightness;
* no dramatic animation.

Focus:

* clearly visible focus ring.

---

# 25. Secondary Button — Light

```text
Background:
transparent

Text:
#171A1D

Border:
#D6D9DC
```

Hover:

```text
Background:
#F1F3F2
```

---

# 26. Secondary Button — Dark

```text
Background:
transparent

Text:
white

Border:
rgba(255,255,255,0.22)
```

Hover:

```text
Background:
rgba(255,255,255,0.06)
```

---

# 27. Dark Button

Used on light environments when green would create too much visual repetition.

```text
Background:
#0C0C0C

Text:
white
```

Hover may introduce subtle DUMAX Green accent.

---

# 28. Ghost Button

Use for low-emphasis actions.

No visible background by default.

Do not use Ghost for primary conversion.

---

# 29. Link Style

Links should remain clearly identifiable.

Possible styles:

* underline on hover;
* arrow icon;
* green directional accent.

Do not hide links using weak gray text.

---

# 30. Button Hierarchy

Each section should usually have:

```text
1 Primary action
+
optional 1 Secondary action
```

Avoid multiple equally dominant CTAs.

---

# 31. Button Icons

Icons may appear:

* before;
* after.

Preferred CTA directional icon:

```text
ArrowRight
```

Keep icons small.

Do not use decorative icons unnecessarily.

---

# 32. Navigation — Desktop

Navbar should contain:

```text
DUMAX logo

Soluciones
Industrias
Tecnología
Casos de éxito
Nosotros
Recursos

Acceso clientes

Solicitar demo
```

Exact navigation may evolve according to Blueprint scope.

---

# 33. Navbar Height

Desktop:

```text
72–80px
```

Mobile:

```text
64–72px
```

Navigation should feel compact and professional.

---

# 34. Navbar Behavior

Homepage may use transparent/dark navigation over hero when visually appropriate.

After scroll, navbar may transition to:

* solid dark;
* solid light;

depending on approved implementation.

Avoid excessive blur and glassmorphism.

---

# 35. Sticky Navigation

Sticky navigation is allowed.

If used:

```text
position: sticky
top: 0
```

It must not create layout jumps.

---

# 36. Mega Menu

Use for complex navigation such as Soluciones.

Mega menu should:

* group options by category;
* use clear hierarchy;
* avoid giant icon grids;
* remain keyboard accessible;
* close predictably.

Possible categories:

```text
Seguridad
Eficiencia
Tecnología
Cumplimiento
```

---

# 37. Mobile Navigation

Use a mobile menu.

Must include:

* logo;
* close control;
* major navigation;
* CTA;
* access to platforms.

No horizontal scrolling.

No tiny links.

No desktop megamenu squeezed into mobile.

---

# 38. Hero — General Structure

Recommended:

```text
Eyebrow / category
↓
H1
↓
Supporting text
↓
Primary CTA + Secondary CTA
↓
Trust / metric detail where appropriate
```

Visual may sit:

```text
right side
```

on desktop.

---

# 39. Homepage Hero

Recommended layout:

```text
55% copy
45% visual
```

Desktop.

Mobile:

```text
Copy
↓
CTA
↓
Visual
```

Dark background is preferred.

---

# 40. Hero Copy Width

Maximum title width:

```text
700–780px
```

Supporting copy:

```text
560–620px
```

Avoid extremely long headlines.

---

# 41. Eyebrows

Small labels above headings may be used.

Examples:

```text
SEGURIDAD PARA FLOTILLAS
TECNOLOGÍA DUMAX
CONTROL DE COMBUSTIBLE
```

Style:

```text
Roboto Medium
12–13px
letter-spacing: 0.06–0.10em
```

Use sparingly.

---

# 42. Section Header

Standard section header contains:

```text
Optional eyebrow
H2
Supporting paragraph
```

Maximum width:

```text
700px
```

Alignment may be:

* left;
* centered;

depending on context.

Avoid centering every section.

---

# 43. Cards — Base

Standard card should include:

```text
Optional icon
Title
Description
Optional link
```

Use:

```text
padding: 24–32px
```

Minimum content hierarchy should be clear.

---

# 44. Solution Cards

Solution cards should focus on a business outcome.

Recommended:

```text
Icon
Category
Title
Short description
Arrow / CTA
```

Do not overload cards with feature lists.

---

# 45. Feature Cards

Use smaller cards for:

* capabilities;
* benefits;
* features;
* hardware categories.

Recommended spacing:

```text
24px
```

---

# 46. Dark Cards

Dark card:

```text
Background:
#161719 or #1C1D20

Text:
white

Border:
rgba(255,255,255,0.10)
```

Highlight selected element with green.

---

# 47. Interactive Cards

Hover may include:

* slight border change;
* subtle elevation;
* icon movement;
* slight background shift.

Do not use:

* scaling > 1.02;
* dramatic rotation;
* exaggerated glow.

---

# 48. Statistics

Metrics should be visually strong.

Recommended:

```text
Metric
Large value

Label
Smaller text
```

Example:

```text
+20,000
Dispositivos instalados
```

Metric may use DUMAX Green.

Avoid animated counters unless animation remains fast and non-essential.

---

# 49. Logo Cloud

Client logos should:

* use approved assets;
* preserve original proportions;
* have consistent visual height;
* avoid distortion.

A neutral monochrome presentation may be considered if brand agreements permit.

Do not recolor logos unless permitted.

---

# 50. Device Cards

Device cards should primarily show:

```text
Product image
Device category
Short use case
Optional CTA
```

Do not publish technical specifications unless validated.

Prefer images from:

```text
public/devices/
```

---

# 51. Device Image Treatment

Preferred:

```text
Clean background
Centered hardware
Consistent padding
High resolution
```

For heterogeneous source images, a neutral card surface may normalize presentation.

Do not artificially redraw actual hardware.

---

# 52. Image Containers

Standard image container may use:

```text
radius: 14–18px
overflow: hidden
```

For photography:

```text
object-fit: cover
```

For hardware:

```text
object-fit: contain
```

---

# 53. Aspect Ratios

Recommended:

## General feature image

```text
16:10
```

## Card image

```text
4:3
```

## Team / people

```text
4:5
```

## Wide storytelling

```text
16:9
```

Avoid mixing random image heights inside the same grid.

---

# 54. Images and Overlays

Dark overlays are allowed when required for text legibility.

Preferred:

```text
black 25–55%
```

depending on source image.

Avoid strong green overlay across full photographs.

---

# 55. Forms

Forms must feel enterprise-ready.

Standard fields:

```text
Label
Input
Optional helper text
Error message
```

Never rely solely on placeholders as labels.

---

# 56. Input Height

Standard:

```text
48px
```

Large:

```text
52px
```

Textarea:

```text
minimum 120px
```

---

# 57. Input Style

Light form:

```text
Background:
white

Border:
#D6D9DC

Text:
#171A1D

Radius:
10px
```

Focus:

```text
clear border change
+
accessible focus ring
```

---

# 58. Form Errors

Use:

```text
Danger
#DC2626
```

Display:

* error message;
* affected field indication.

Do not use color alone.

---

# 59. Form Success

Use a clear confirmation.

Do not leave users wondering whether submission worked.

Future behavior may include:

```text
Success state
+
CRM submission confirmation
```

---

# 60. Checkbox and Radio

Minimum interactive target:

```text
44x44px effective target
```

Visual control may be smaller.

Labels must be clickable.

---

# 61. Tabs

Tabs may be used for closely related content.

Examples:

* safety categories;
* dashboard views;
* hardware categories.

Avoid hiding critical SEO content behind unnecessary interaction.

---

# 62. Accordions

Primary use:

```text
FAQ
```

Can also support:

* specification details;
* process steps.

Accordions must be keyboard accessible.

---

# 63. Badges

Badges may indicate:

```text
Nuevo
Integración
Seguridad
Eficiencia
Tecnología
```

Avoid excessive badges.

Do not use them as decoration.

---

# 64. Tables

Tables should be used only when comparison benefits from columns.

For mobile:

* allow controlled horizontal scroll;
* or transform into cards when meaningful.

Do not create huge tables for marketing content.

---

# 65. Dashboard Mockups

Dashboard visualization should feel credible.

Use:

```text
Dark neutral surfaces
White text
Green selected state
Semantic alerts
Clear spacing
```

Avoid fake complexity.

---

# 66. Charts

Preferred chart principles:

* limited series;
* readable legends;
* clear labels;
* meaningful units.

Do not use 3D charts.

Do not use pie charts with many categories.

---

# 67. Maps

Map visualization may use:

```text
neutral base
green route / active unit
semantic colors for alerts
```

Routes should remain readable.

Do not overwhelm map visuals with dozens of fake markers.

---

# 68. Icons

Proposed library:

```text
Lucide
```

Status:

```text
Approved design direction
Install only when implementation requires it
```

Preferred sizes:

```text
16px
20px
24px
32px
```

Larger icons only for intentional feature illustrations.

---

# 69. Icon Stroke

Keep one consistent visual stroke weight.

Do not mix multiple icon systems.

---

# 70. Icon Containers

For feature cards, icon containers may use:

```text
40–48px
```

background:

* subtle green tint on light sections;
* subtle dark surface on dark sections.

Avoid circular icon containers everywhere.

---

# 71. Dividers

Use dividers sparingly.

Light:

```text
#E6E8EA
```

Dark:

```text
rgba(255,255,255,0.10)
```

Avoid section separators made of decorative lines without purpose.

---

# 72. Footer

Footer environment:

```text
DUMAX Black
#0C0C0C
```

Content:

```text
Logo
Short description
Solutions
Company
Resources
Legal
Contact
Social links
```

Secondary text should use reduced contrast but remain readable.

---

# 73. Footer Spacing

Desktop:

```text
80–96px top
40px bottom
```

Mobile:

```text
56–72px top
32px bottom
```

---

# 74. CTA Sections

Major CTA section may use:

```text
Dark background
Large white heading
Green primary button
```

Keep message concise.

Example structure:

```text
Headline
Supporting sentence
CTA
```

---

# 75. Trust Sections

Trust should be communicated using:

* metrics;
* real images;
* client logos;
* certifications only if approved;
* real testimonials;
* case studies;
* office presence.

Visual hierarchy should favor evidence over decorative claims.

---

# 76. Responsive Cards

Desktop:

```text
3 or 4 columns where appropriate
```

Tablet:

```text
2 columns
```

Mobile:

```text
1 column
```

Avoid 2-column mobile cards for content-heavy sections.

---

# 77. Responsive Typography

Use responsive sizing through Tailwind or CSS `clamp()` where helpful.

Example conceptual behavior:

```text
H1:
40px mobile
→
56px desktop
```

Do not create sudden typography jumps at breakpoints.

---

# 78. Mobile CTA Behavior

Important CTAs should remain clearly visible.

Do not create permanent sticky bottom CTA unless proven useful.

For mobile hero:

```text
Primary button:
full width allowed

Secondary:
full width or inline based on space
```

---

# 79. Touch Targets

Interactive controls should target at least:

```text
44x44px
```

especially:

* navigation;
* menu;
* buttons;
* accordions;
* icon buttons.

---

# 80. Motion Tokens

Recommended motion durations:

```text
Fast:
120–160ms

Standard:
180–240ms

Slow:
300–450ms
```

Avoid marketing animations longer than ~600ms for routine interactions.

---

# 81. Easing

Use natural easing.

Preferred:

```text
ease-out
```

for entrances.

```text
ease-in-out
```

for state transitions.

Do not invent many different motion curves.

---

# 82. Hover Behavior

Hover should provide feedback, not spectacle.

Examples:

```text
border changes
background shift
arrow movement 2–4px
small elevation
icon color change
```

---

# 83. Entrance Animation

Allowed for:

* hero content;
* selected cards;
* statistics;
* dashboard mockups.

Do not animate every paragraph.

Content must remain usable without animation.

---

# 84. Reduced Motion

Respect:

```text
prefers-reduced-motion
```

Disable non-essential movement for users who request it.

---

# 85. Accessibility Contrast

Text and interactive components should meet WCAG contrast requirements.

Pay particular attention to:

```text
DUMAX Green
#70F848
```

on light backgrounds.

Green should generally not be used for small text on white.

---

# 86. Focus States

Keyboard focus must always be visible.

Possible style:

```text
2–3px focus ring
```

using:

* green;
* neutral high contrast;

depending on background.

---

# 87. Links vs Buttons

Use:

```text
<a>
```

for navigation.

Use:

```text
<button>
```

for actions.

Do not style interactive `div` elements as buttons.

---

# 88. Empty States

Future product-related UI mockups should use purposeful empty states.

Avoid generic:

```text
No data
```

when a useful explanation can be shown.

---

# 89. Loading States

Marketing site should minimize visible loading.

When needed:

* lightweight skeleton;
* subtle spinner;
* reserved dimensions.

Avoid layout shift.

---

# 90. Error States

Errors should be:

* clear;
* human readable;
* actionable.

Do not expose technical stack traces to users.

---

# 91. SEO and Design

Important marketing copy should remain visible in the HTML.

Do not hide primary content in:

* carousels;
* complex animations;
* hover-only content.

Headings should follow meaningful hierarchy.

---

# 92. H1 Rule

Each page should generally have one primary H1.

Do not use multiple H1s simply for visual styling.

---

# 93. Component Naming

Use semantic component names.

Good:

```text
Hero
SolutionCard
StatsSection
IndustryCard
DemoForm
MegaMenu
```

Avoid:

```text
CoolSection
GreenBox
Block2
CardNew
```

---

# 94. Component Variants

Where needed, use variants instead of duplicate components.

Example:

```text
Button
variant:
primary
secondary
dark
ghost
```

Avoid separate components:

```text
GreenButton
BlackButton
WhiteButton
```

---

# 95. Section Components

Reusable section patterns may include:

```text
SectionHeader
StatsSection
SolutionGrid
FeatureSplit
LogoCloud
CTASection
FAQSection
```

Do not abstract one-off layouts prematurely.

---

# 96. Visual QA Checklist

Before approving any page, check:

```text
Logo correct
Typography correct
Spacing consistent
No horizontal overflow
Images optimized
Cards aligned
CTA hierarchy clear
Mobile layout intentional
Dark/light contrast correct
Links visible
Focus states visible
No broken assets
No console errors
```

---

# 97. Homepage Visual Sequence

Target homepage rhythm:

```text
1. Dark Hero

2. Light Metrics / Credibility

3. Light or Off-white Solution Categories

4. Off-white Problem/Solution Content

5. Dark Platform / Technology

6. Light Custom Development

7. Light Industries

8. Off-white Devices / Accessories

9. Human / Consulting Section

10. Client Trust

11. Dark Final CTA

12. Dark Footer
```

This structure may evolve slightly during prototyping, but the dark/light rhythm should remain.

---

# 98. Homepage Density

The homepage should feel informative without becoming the full catalog.

Use:

```text
Short summaries
+
clear links to deeper pages
```

Do not put every product feature on the homepage.

---

# 99. Design Priority

When choosing between:

```text
More decorative
```

and:

```text
More understandable
```

choose understandable.

When choosing between:

```text
More animated
```

and:

```text
Faster
```

choose faster unless animation materially improves understanding.

---

# 100. MVP Component Set

Before homepage development, the first reusable component set should include:

```text
Container
Section
SectionHeader

Button

Navbar
MegaMenu
MobileMenu
Footer

Hero

Stat
StatsSection

SolutionCard
FeatureCard
IndustryCard
DeviceCard

CTASection

Input
Textarea
Checkbox
Select

ContactForm
DemoForm

Accordion
```

Do not implement all components simultaneously unless explicitly requested.

---

# 101. Foundation Implementation Order

Recommended UI implementation sequence:

```text
1. Design tokens

2. Typography

3. Container / spacing primitives

4. Buttons

5. Navbar

6. Footer

7. Cards

8. Hero primitives

9. Forms

10. Homepage sections
```

---

# 102. Current Implementation Constraint

At the time this document is defined:

* the brand system exists;
* device imagery has begun to be added;
* full corporate photography may be added later;
* production integrations are not yet configured.

Therefore UI implementation must be able to work with temporary approved placeholders without depending on unconfirmed assets.

---

# 103. No Placeholder Aesthetic

Temporary assets are acceptable.

Temporary visual design is not.

Even during MVP development:

* spacing;
* typography;
* layout;
* responsive behavior;

must already follow the design system.

---

# 104. Content Placeholder Rule

Never use Lorem Ipsum.

If final text is unavailable, use descriptive placeholders such as:

```text
[PENDING APPROVED COPY]
```

or clearly identified draft content based on Blueprint.

---

# 105. Design System Governance

If implementation requires a new:

* color;
* spacing value;
* radius;
* button type;
* card pattern;
* typography style;

first determine whether an existing token can solve the need.

If not, add the new rule deliberately and update this document where appropriate.

Do not let the design system grow accidentally.

---

# 106. Definition of Design-System Compliance

A component is compliant when:

```text
Uses approved colors/tokens
Uses approved typography
Uses spacing rhythm
Uses approved radius
Has intentional responsive behavior
Supports keyboard navigation
Maintains contrast
Does not introduce unsupported visual styles
Reuses existing component patterns where appropriate
```

---

# 107. Approved MVP Design Direction

The DUMAX MVP uses:

```text
Typography:
Roboto

Accent:
#70F848

Dark base:
#0C0C0C

Light base:
#F7F8F7

Surface style:
Clean, restrained, structured

Card radius:
10–14px

Large container radius:
16–18px

Buttons:
48px minimum height

Desktop container:
1280px

Desktop section spacing:
96–120px

Mobile section spacing:
56–72px

Grid:
12 / 8 / 4

Visual system:
Alternating Dark + Light

Icon style:
Outline / geometric

Image style:
Realistic / operational / technological

Motion:
Subtle and functional
```

---

# 108. Final Principle

The DUMAX website should not attempt to look technological through decorative futurism.

It should look technological because:

* information is organized;
* data is clear;
* hardware is real;
* interactions are precise;
* visual hierarchy is disciplined;
* performance is strong;
* business outcomes are understandable.

The intended result is a web experience that feels capable of supporting serious fleet operations and enterprise customers.
