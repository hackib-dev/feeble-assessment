# Feeble Assessment - Frontend Developer Assignment

A pixel-perfect implementation of the Feeble assessment featuring smooth animations, responsive design, and clean, maintainable code.

## 🚀 Live Demo

**Live Site:** https://feeble-assessment.vercel.app  
**Repository:** https://github.com/hackib-dev/feeble-assessment.git

## 🛠️ Tech Stack

- **Framework:** Next.js 15.3.8 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion 11
- **UI Components:** shadcn/ui + Radix UI
- **Font:** GeneralSans
- **Deployment:** Vercel

## ✨ Features Implemented

### Pixel-Perfect Design ✅

- Exact spacing, padding, and margins from Figma specifications
- Typography matching (font sizes: 64px desktop, 48px tablet, 36px mobile)
- Color accuracy using exact hex values (`#007AFF`, `#00336B`, etc.)
- Responsive breakpoints at 768px and 1024px
- Layout proportions match design 1:1

### Code Quality ✅

- TypeScript-first with strict type checking
- Reusable component architecture
- Design tokens system for maintainability
- Clean file organization and naming conventions
- Semantic HTML with proper accessibility
- Mobile-first responsive approach
- Zero console errors or warnings

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/hackib-dev/feeble-assessment.git

cd feeble-assessment

# Install dependencies
yarn

# Run development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the hero section.

### Build for Production

```bash
# Create production build
yarn build

# Start production server
yarn start
```

## 📁 Project Structure

```
feeble-assessment/
├── app/
│   ├── fonts
│   ├── page.tsx                  # Page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── feeble/
│   │   ├── HeroSection.tsx       # Main hero component
│   │   ├── Navigation.tsx        # Top navigation bar
│   └── ui/
│       └── button.tsx            # Reusable button component
├── lib/
│   ├── feeble-tokens.ts          # Design system tokens
│   └── utils.ts                  # Utility functions
├── public/
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## 🎨 Design System

### Color Palette

```typescript
Primary Colors:
- Primary Blue:    #007AFF
- Primary Dark:    #00336B
- Primary Light:   #3395FF
- Accent Blue:     #84BAF5

Background:
- White:           #FFFFFF
- Light Gray:      #F5F7FA

Text:
- Primary:         #1D2026
- Secondary:       #6C788F
- Tertiary:        #828282
```

### Available Scripts

```bash

yarn dev                    # Run dev server with hot reload
yarn build                  # Production build
yarn start                  # Start production server


yarn lint                   # Run ESLint
yarn lint-fix              # Fix ESLint issues automatically
yarn format                # Format code with Prettier
yarn check-format          # Check Prettier formatting
yarn check-lint            # Check ESLint standards
yarn check-types           # TypeScript type checking
yarn test-all              # Run all checks + build


yarn prepare               # Setup Husky git hooks
```

### Pre-commit Hooks (Husky)

Automatically enforced on every commit:

- ✅ Prettier formatting check
- ✅ ESLint standards enforcement
- ✅ TypeScript type validation
- ✅ Build verification

## 📝 Key Implementation Decisions

### 1. Component Architecture

- **Decision:** Atomic design with component composition
- **Rationale:** Reusability, maintainability, and scalability
- **Trade-off:** Slightly more files, but cleaner organization

### 2. Animation Strategy

- **Decision:** Framer Motion for complex animations
- **Rationale:** Declarative API, better performance than CSS for complex sequences
- **Trade-off:** Additional 30KB bundle size, but worth it for animation quality

### 3. Design Tokens

- **Decision:** Centralized design token system
- **Rationale:** Single source of truth, easy theme changes
- **Benefit:** Can switch themes or rebrand quickly

### 4. Mobile-First CSS

- **Decision:** Build mobile layout first, scale up
- **Rationale:** Better performance on mobile devices
- **Benefit:** Progressive enhancement approach

**Design File:** [Figma Link](https://www.figma.com/design/2TLLR4TOFL4W5YFRz9cHIt/)
