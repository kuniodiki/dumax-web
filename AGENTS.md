# DUMAX Web — Agent Instructions

This file defines the mandatory operating rules for any AI coding agent working inside this repository.

Project:

```text
dumax-web
```

Primary objective:

Build a production-grade corporate website for DUMAX Smart Tracking focused on B2B lead generation, brand credibility, telematics, fleet security, operational efficiency, compliance support, and technology integrations.

The website must present DUMAX as a technology company that solves operational problems, not simply as a GPS reseller.

---

# 1. Source of truth

Before making architectural, visual, content, SEO, or structural decisions, read the relevant project documentation.

Priority order:

```text
1. AGENTS.md
2. docs/BLUEPRINT.md
3. docs/BRAND.md
4. docs/DESIGN_SYSTEM.md
5. docs/CONTENT_GUIDE.md
6. docs/ARCHITECTURE.md
7. docs/SEO.md
8. docs/ROADMAP.md
```

If documentation conflicts:

```text
AGENTS.md
>
BLUEPRINT.md
>
specialized docs
>
existing implementation
```

Do not silently reinterpret documented requirements.

If information required to implement something is missing, preserve a safe placeholder or TODO instead of inventing business facts.

---

# 2. Next.js documentation

This project uses the installed version of Next.js.

Before making decisions involving Next.js APIs, configuration, routing, rendering, metadata, caching, images, fonts, server actions, middleware, Turbopack, or other framework-specific behavior:

1. Inspect the installed Next.js version.
2. Prefer the documentation available for that installed version.
3. Do not assume an older Next.js API is still valid.
4. Do not introduce legacy Pages Router patterns unless explicitly required.

The project uses:

```text
Next.js
App Router
TypeScript
React
Tailwind CSS
```

Do not migrate away from this stack without explicit authorization.

---

# 3. Project philosophy

Every implementation decision should support at least one of these objectives:

```text
Brand credibility
Lead generation
Operational clarity
Security
Performance
Accessibility
Maintainability
SEO
Conversion
```

Do not add functionality merely because it looks impressive.

Avoid unnecessary complexity.

Prefer straightforward, maintainable solutions over clever abstractions.

---

# 4. Scope discipline

Do not build the entire website unless explicitly instructed.

Work only on the requested phase, page, component, or issue.

The expected development sequence is:

```text
Foundation
↓
Brand context
↓
Design system
↓
Navbar and Footer
↓
Homepage
↓
Responsive QA
↓
Core solution pages
↓
Industry pages
↓
Conversion integrations
↓
SEO expansion
```

Do not jump ahead.

For example:

If asked to work on the design system, do not also build the homepage.

If asked to build the homepage, do not independently create ten additional product pages.

---

# 5. Business positioning

DUMAX must not be presented merely as:

```text
A GPS tracking company
```

The intended positioning is closer to:

```text
A Mexican technology company that combines
fleet security,
telematics,
operational efficiency,
data,
integrations,
and customized technology solutions.
```

Core categories:

```text
Security
Efficiency
Compliance
Technology
```

The site should emphasize outcomes such as:

```text
Reduce risk
Improve operational control
Protect assets
Monitor fleets
Reduce inefficiencies
Control fuel
Improve driver safety
Automate processes
Connect operational systems
Turn telematics data into decisions
```

---

# 6. Never invent business facts

This is mandatory.

Do not invent:

* customers;
* testimonials;
* certifications;
* government permits;
* associations;
* integrations;
* statistics;
* savings percentages;
* ROI;
* recovery percentages;
* response times;
* availability guarantees;
* security certifications;
* device capabilities;
* technical specifications;
* office locations;
* awards;
* regulatory claims;
* contracts;
* partnerships.

If a value is not documented, do not manufacture it.

Use:

```text
TODO
Placeholder
Pending validation
```

when appropriate.

---

# 7. Corporate metrics

Only use corporate figures that are explicitly supported by project documentation.

Current approved examples may include values such as:

```text
+20,000 devices installed
1,398 clients
+10 years of experience
```

Before publishing them, verify they remain approved in project documentation.

Do not modify corporate figures for marketing effect.

---

# 8. Regulatory content

Do not publish legal or regulatory claims that have not been formally validated.

In particular:

* do not infer compliance;
* do not interpret regulation as legal advice;
* do not claim certification unless confirmed;
* do not publish incomplete standards from draft source material.

If regulatory information is marked as pending research or validation, keep it out of production copy.

---

# 9. Content style

The website is B2B.

Copy should be:

```text
Clear
Concise
Professional
Commercial
Specific
Outcome-oriented
Technically credible
```

Avoid:

```text
Generic marketing fluff
Empty superlatives
Overuse of "innovative"
Overuse of "leading"
Excessive exclamation marks
Artificial urgency
Unverified claims
Long walls of text
```

Prefer:

```text
Problem
→
Solution
→
Operational benefit
→
Call to action
```

---

# 10. Language

Primary website language:

```text
Spanish
```

Use natural professional Mexican Spanish.

Technical terms that are commonly used in English may remain in English where appropriate, for example:

```text
API
Web service
ERP
CRM
TMS
Dashboard
Ecodriving
ADAS
DMS
```

Do not translate industry terminology into awkward alternatives merely for consistency.

---

# 11. Design direction

The website should visually feel like:

```text
B2B SaaS
+
industrial technology
+
fleet operations
+
enterprise logistics
```

It should not look like:

```text
A generic WordPress theme
A small local GPS reseller
A catalog from the early 2010s
A crypto startup
A gaming website
A futuristic sci-fi dashboard
```

---

# 12. Visual principles

Use:

* generous whitespace;
* clear hierarchy;
* strong typography;
* professional photography;
* structured grids;
* clear CTAs;
* restrained motion;
* high-quality UI mockups;
* consistent cards;
* deliberate section rhythm.

Avoid:

* excessive gradients;
* glowing neon effects;
* glassmorphism everywhere;
* huge border radii on every element;
* excessive shadows;
* random iconography;
* decorative clutter;
* autoplay videos;
* parallax-heavy interfaces;
* scroll hijacking.

---

# 13. Brand colors

Never invent the official DUMAX color palette.

Use design tokens.

Do not scatter raw color values across components.

Prefer variables or Tailwind tokens such as:

```text
brand-primary
brand-secondary
brand-accent
background
surface
surface-dark
text-primary
text-secondary
text-muted
border
success
warning
danger
```

Final values must come from:

```text
docs/BRAND.md
```

If `BRAND.md` has not yet been finalized, do not create a permanent visual identity based on guessed colors.

---

# 14. Typography

Do not introduce more than two primary font families without explicit approval.

Typography must prioritize:

```text
Readability
Professional appearance
Performance
Spanish character support
```

Use a consistent scale.

Do not create arbitrary font sizes inside individual components when a design token or existing style is available.

---

# 15. Component architecture

Prefer reusable components.

Expected categories:

```text
components/
├── layout/
├── sections/
├── ui/
└── forms/
```

Before creating a component:

1. Search the repository for an existing equivalent.
2. Reuse or extend it if appropriate.
3. Do not duplicate components with slightly different names.

Bad:

```text
PrimaryButton.tsx
MainButton.tsx
CTAButton.tsx
BlueButton.tsx
```

Prefer one composable component with variants.

---

# 16. Avoid premature abstraction

Do not build complicated component systems before they are needed.

Do not create abstractions solely to reduce a few repeated lines.

Prefer readability.

Create shared abstractions when repetition represents a real reusable pattern.

---

# 17. TypeScript

TypeScript must remain strict and meaningful.

Rules:

* avoid `any`;
* avoid unsafe type assertions;
* define component props;
* type data structures;
* type API responses;
* type forms;
* use discriminated unions where useful;
* remove unused variables and imports.

Do not suppress TypeScript errors just to make the build pass.

---

# 18. React

Prefer modern React patterns compatible with the installed Next.js version.

Avoid unnecessary client components.

Default to server components where possible.

Add:

```tsx
"use client";
```

only when a component actually requires browser-side interactivity, hooks, state, or client-only APIs.

Do not turn entire pages into client components merely because one nested element is interactive.

---

# 19. Next.js App Router

Use App Router conventions.

Expected routing lives under:

```text
app/
```

Prefer:

```text
layout.tsx
page.tsx
loading.tsx
not-found.tsx
error.tsx
```

where appropriate.

Do not introduce Pages Router:

```text
pages/
```

unless explicitly requested.

---

# 20. Metadata and SEO

Every production page must eventually have appropriate metadata.

At minimum consider:

```text
title
description
canonical
Open Graph
robots behavior
structured data where relevant
```

Do not use the same generic title and description across the entire website.

SEO copy must remain readable for humans.

Never keyword-stuff.

---

# 21. URL conventions

Use readable lowercase Spanish slugs.

Prefer:

```text
/soluciones/seguridad/control-combustible
```

Avoid:

```text
/product?id=42
/controlCombustible
/SolutionFuelTracking
```

Do not change published route conventions casually.

---

# 22. Tailwind CSS

Use Tailwind consistently.

Avoid:

* massive unreadable class strings when extraction improves clarity;
* arbitrary values for everything;
* conflicting responsive utilities;
* duplicating the same class combinations throughout the project.

Prefer design tokens and reusable patterns.

Do not introduce another CSS framework.

---

# 23. UI libraries

Do not install UI libraries automatically.

If shadcn/ui is introduced:

* use it as a technical foundation;
* customize it to the DUMAX design system;
* do not leave default demo styling;
* install only components actually required.

Do not install:

```text
Material UI
Bootstrap
Ant Design
Chakra
Mantine
```

unless explicitly approved.

---

# 24. Dependencies

Before installing any package:

1. Determine whether native React, Next.js, browser, or existing project functionality already solves the problem.
2. Verify the package is actively maintained.
3. Check whether it materially improves the implementation.
4. Avoid adding large packages for trivial tasks.

Do not install dependencies simply because they are popular.

Whenever installing a dependency, briefly document why it is necessary.

---

# 25. Images

Use Next.js image optimization where appropriate.

Prefer:

```text
next/image
```

Do not use giant unoptimized images.

Preferred formats:

```text
AVIF
WebP
SVG
```

Do not invent customer logos.

Do not use copyrighted or random internet imagery without authorization.

Prefer approved DUMAX assets stored under:

```text
public/
```

---

# 26. Asset organization

Expected structure:

```text
public/
├── brand/
├── images/
├── devices/
├── clients/
└── icons/
```

Keep filenames descriptive.

Good:

```text
eco5-lite-front.webp
dumax-logo-white.svg
fleet-dashboard-desktop.webp
```

Bad:

```text
IMG_23948.png
newfinal2.jpg
logo-good-final-final.svg
```

---

# 27. Forms

Forms must be:

* accessible;
* validated;
* secure;
* typed;
* resistant to accidental duplicate submissions;
* prepared for server-side handling.

Do not expose CRM credentials or API keys in browser code.

Expected architecture:

```text
Client
↓
Server Action or Route Handler
↓
CRM / email / API
```

---

# 28. Secrets

Never commit:

```text
API keys
Tokens
Passwords
Private certificates
CRM credentials
Platform credentials
Google secrets
Webhook secrets
```

Use environment variables.

Expected files:

```text
.env.local
.env.example
```

`.env.local` must never be committed.

`.env.example` may contain variable names but never real secret values.

---

# 29. Analytics

Do not add trackers without a clear purpose.

Expected future analytics may include:

```text
Google Analytics
Google Tag Manager
Google Search Console
```

Key events may include:

```text
demo_click
demo_submit
whatsapp_click
phone_click
contact_submit
solution_view
industry_view
case_study_view
platform_login_click
```

Use consistent event naming.

---

# 30. Performance

Performance is a product requirement.

Avoid:

* unnecessary client JavaScript;
* huge dependency bundles;
* autoplay video;
* oversized images;
* unnecessary animation libraries;
* excessive third-party scripts.

Prefer:

* server rendering where appropriate;
* optimized images;
* optimized fonts;
* dynamic imports where justified;
* semantic HTML;
* lightweight interaction.

---

# 31. Accessibility

At minimum maintain:

* keyboard navigation;
* visible focus states;
* semantic landmarks;
* alt text;
* labels;
* sufficient contrast;
* accessible forms;
* meaningful buttons and links;
* reduced-motion respect where relevant.

Do not rely solely on color to convey meaning.

---

# 32. Responsive design

Every production feature must be checked at minimum in:

```text
Desktop
Tablet
Mobile
```

Do not treat mobile as an afterthought.

Avoid simply stacking every desktop element vertically without considering mobile usability.

Navigation, cards, typography, forms, CTAs, and spacing must be intentionally responsive.

---

# 33. Animation

Animation should support comprehension.

Allowed examples:

* subtle fades;
* subtle entrance transitions;
* restrained hover states;
* counters;
* route/map visualization;
* small interface transitions.

Avoid:

* distracting motion;
* constant floating;
* animation on every element;
* long delays;
* scroll hijacking;
* excessive parallax.

Respect:

```text
prefers-reduced-motion
```

when relevant.

---

# 34. Accessibility of calls to action

Primary conversion actions should remain obvious.

Core examples:

```text
Solicitar una demostración
Hablar con un especialista
Explorar soluciones
Contactar a DUMAX
```

Do not overwhelm pages with five equally prominent CTAs.

Use a clear CTA hierarchy.

---

# 35. Development workflow

Before editing:

1. Read relevant documentation.
2. Inspect related existing code.
3. Understand current implementation.
4. Confirm scope.

During implementation:

1. Keep changes focused.
2. Reuse existing architecture.
3. Avoid unrelated cleanup.
4. Preserve existing working behavior.

After implementation:

1. Run lint.
2. Run type validation if separately configured.
3. Run production build.
4. Test the affected route.
5. Verify responsive behavior when visual work is involved.

---

# 36. Required validation

Before considering an implementation complete, run:

```powershell
npm run lint
```

and:

```powershell
npm run build
```

Both must pass.

Do not report completion if either fails.

If a failure is unrelated and pre-existing, document it explicitly.

---

# 37. Browser verification

For visual work, use browser verification when available.

Inspect:

* desktop;
* mobile;
* overflow;
* broken images;
* typography;
* interaction;
* navigation;
* layout shifts;
* console errors.

Do not claim a UI change looks correct without checking the rendered application.

---

# 38. Do not hide errors

Never resolve problems by:

* disabling ESLint rules globally;
* adding broad `eslint-disable`;
* turning off TypeScript strictness;
* using `@ts-ignore`;
* swallowing exceptions;
* commenting out failing tests;
* deleting functionality.

Fix root causes.

---

# 39. Git discipline

Do not make unrelated changes in the same task.

Recommended branch naming:

```text
feature/*
fix/*
refactor/*
docs/*
```

Examples:

```text
feature/homepage
feature/navigation
feature/design-system
fix/mobile-menu
```

Do not push directly to `main` unless explicitly instructed.

Do not rewrite Git history unless explicitly instructed.

---

# 40. Commits

Commits should be deliberate and scoped.

Preferred convention:

```text
feat:
fix:
refactor:
docs:
style:
test:
chore:
```

Examples:

```text
feat: add homepage hero section
fix: correct mobile navigation overflow
docs: define DUMAX design system
chore: configure project foundation
```

Do not make meaningless commits such as:

```text
changes
update
fix stuff
final
final2
```

---

# 41. Existing project integrity

Do not:

* delete files simply because they appear unused without verifying;
* rewrite configuration unnecessarily;
* replace the project setup;
* change package manager;
* reset Git;
* recreate the app from scratch;
* change framework version;

unless explicitly instructed.

---

# 42. Repository boundaries

This repository is located inside a directory that may contain unrelated projects.

Do not access, modify, move, rename, or delete files outside the active `dumax-web` repository unless explicitly instructed.

The working repository is:

```text
C:\Users\kunio\Documents\ClaudeProjects\dumax-web
```

Other directories under `ClaudeProjects` are out of scope.

---

# 43. External services

Do not connect external services automatically.

Examples:

```text
Vercel
Zoho
Google Analytics
Google Tag Manager
WhatsApp APIs
CRM
Email providers
Databases
CMS
```

Prepare integration architecture where requested, but do not create accounts, expose secrets, or deploy changes without instruction.

---

# 44. CMS strategy

The initial website should not depend on WordPress.

For the first production phase, prefer content managed inside the repository.

Expected:

```text
content/
```

A headless CMS may be evaluated later if publication volume justifies it.

Do not introduce a CMS during foundation work unless explicitly requested.

---

# 45. Conversion first

This website exists to support business.

Design decisions should help users:

1. understand what DUMAX does;
2. identify the solution relevant to them;
3. trust the company;
4. take a commercial action.

A visually impressive section that hurts clarity should be simplified.

---

# 46. Homepage priorities

The homepage should eventually communicate, in this approximate sequence:

```text
1. Value proposition
2. Corporate credibility
3. Main solution categories
4. Problems DUMAX solves
5. Platform / operational visibility
6. Technology and custom development
7. Industries
8. Hardware / sensors ecosystem
9. Human support and consulting
10. Customer trust
11. Final conversion CTA
```

Do not treat the homepage as a list of every DUMAX product.

---

# 47. Product page pattern

Where applicable, solution pages should follow:

```text
Hero
↓
Problem
↓
DUMAX solution
↓
Benefits
↓
Features
↓
How it works
↓
Use case
↓
Integrations
↓
FAQ
↓
CTA
```

Do not mechanically force sections that do not make sense for a specific solution.

---

# 48. Industry page pattern

Industry pages should begin from customer operations, not from DUMAX products.

Preferred logic:

```text
Industry challenges
↓
Operational risks
↓
Relevant DUMAX capabilities
↓
Example workflow
↓
Benefits
↓
CTA
```

---

# 49. Customer proof

Customer logos, testimonials, case studies, and performance metrics require validation.

Never create fictional social proof.

When approved evidence is unavailable, omit the section or use an internal placeholder.

---

# 50. Device information

Do not infer hardware specifications.

If device data is required, use approved technical documentation.

Do not claim:

* battery duration;
* IP rating;
* network compatibility;
* accuracy;
* communication protocol;
* sensing capability;

unless documented.

---

# 51. Security claims

Use precise language.

Avoid unsupported claims such as:

```text
100% secure
Unhackable
Guaranteed recovery
Zero downtime
Always connected
Impossible to disable
```

Security copy must describe actual capabilities without absolute promises.

---

# 52. No fake dashboards

If interface mockups are used before actual screenshots are approved:

* clearly create representative UI;
* do not show invented operational numbers that could be mistaken for actual customer data;
* avoid logos or company names from real clients;
* use neutral sample data.

---

# 53. Personal data

Do not place real customer personal information into source code, fixtures, mockups, screenshots, or public content.

Use synthetic data for demos.

---

# 54. Maintain documentation

If implementation changes a documented architectural rule, update the relevant documentation in the same task where appropriate.

Examples:

```text
New design token
→ DESIGN_SYSTEM.md

New route convention
→ ARCHITECTURE.md

New SEO policy
→ SEO.md
```

Documentation should reflect reality.

---

# 55. Communication during coding tasks

When reporting work:

State:

```text
What changed
Why
Files affected
Validation performed
Remaining limitations
```

Do not report success based solely on code generation.

---

# 56. When uncertain

If uncertainty involves a minor implementation detail, choose the safest maintainable option consistent with these documents.

If uncertainty could materially alter:

* brand;
* business claims;
* architecture;
* security;
* user data;
* integrations;
* published content;

do not invent an answer.

Leave the implementation reversible and document the unresolved point.

---

# 57. Definition of done

A coding task is complete only when:

```text
Requested scope implemented
Relevant documentation respected
No invented business facts introduced
No unrelated files modified
Responsive behavior checked when applicable
Lint passes
Production build passes
No known console-breaking errors remain
```

---

# 58. Current project stage

The project is currently in:

```text
FOUNDATION
```

Until explicitly instructed otherwise:

Do not build the full site.

Do not create all planned pages.

Do not invent the final visual identity.

Do not connect production services.

Primary work should focus on:

```text
Repository structure
Documentation
Architecture
Design system preparation
Safe technical foundation
```

---

# 59. Core project principle

When choosing between:

```text
More impressive
```

and:

```text
More credible, clear, maintainable, performant and useful
```

choose the second option.

The final DUMAX website should communicate:

**DUMAX is a technology partner that connects, protects and optimizes fleet operations.**

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
